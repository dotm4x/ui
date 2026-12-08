import { type ReactElement, useEffect, useLayoutEffect, useRef } from 'react'

import { readColors } from './colors.js'
import { drawAtlas } from './glyph-atlas.js'
import { trackPointer } from './pointer.js'
import type { LayerOptions } from './types.js'
import { animateFrames, useOnScreen } from './use-frames.js'

type ShaderOptions = LayerOptions & {
  /** Characters the shader can cut out of `u_atlas`, and their size in CSS pixels. */
  glyphs?: { characters: string; size: number } | undefined
}

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

// What every shader is given, with the noise most of them are made of.
const head = `precision mediump float;
uniform vec2 u_size, u_pointer;
uniform float u_time, u_inside;
uniform vec3 u_surface, u_text, u_a, u_b, u_c, u_d, u_press[8];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  float sum = 0.0, size = 0.5;
  for (int i = 0; i < 5; i++) { sum += size * noise(p); p = p * 2.02 + 17.0; size *= 0.5; }
  return sum;
}
`

function build(gl: WebGLRenderingContext, fragment: string): WebGLProgram | null {
  const program = gl.createProgram()

  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, head + fragment],
  ] as const) {
    const shader = gl.createShader(type)

    if (!shader) {
      return null
    }

    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }

  gl.linkProgram(program)

  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

/**
 * Draws a fragment shader on a canvas until stopped. The canvas is its own: a context that was let
 * go can not be asked for again, so none is used twice.
 */
function paint(host: HTMLElement, fragment: string, options: () => ShaderOptions): () => void {
  const canvas = host.appendChild(host.ownerDocument.createElement('canvas'))
  const gl = canvas.getContext('webgl')
  const program = gl && build(gl, fragment)
  const remove = (): void => {
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    canvas.remove()
  }

  // Without WebGL the background is left as the surface behind it.
  if (!gl || !program) {
    return remove
  }

  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const at = (name: string) => gl.getUniformLocation(program, name)
  const { pointer, stop } = trackPointer(canvas)
  let colors = readColors(host, options().palette, options().colors)
  let atlas = ''
  let read = 0
  let clock = 0
  let inside = 0

  const end = animateFrames((time, delta) => {
    const { palette, colors: picks, speed = 1, interactive = true, glyphs } = options()
    const scale = Math.min(window.devicePixelRatio || 1, 1.5)
    const width = Math.round(canvas.clientWidth * scale)
    const height = Math.round(canvas.clientHeight * scale)
    clock += delta * speed

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    }

    // The theme and the options can change under it.
    if (time - read > 0.25) {
      colors = readColors(host, palette, picks)
      read = time
    }

    const wanted = glyphs
      ? `${String(glyphs.size * scale)} ${glyphs.characters} ${document.fonts.status}`
      : ''

    if (glyphs && wanted !== atlas) {
      const drawn = drawAtlas(host, glyphs.characters, glyphs.size * scale)

      if (drawn) {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawn.image)
        // The only wrapping and filtering a texture of any size allows.
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.uniform2f(at('u_cell'), ...drawn.cell)
        gl.uniform1f(at('u_count'), drawn.count)
      }

      atlas = wanted
    }

    // Eased, so nothing jumps when the pointer comes or goes.
    inside += ((interactive && pointer.inside ? 1 : 0) - inside) * 0.08
    gl.uniform2f(at('u_size'), width, height)
    gl.uniform1f(at('u_time'), clock)
    gl.uniform1f(at('u_inside'), inside)
    gl.uniform2f(at('u_pointer'), pointer.x * scale, height - pointer.y * scale)
    gl.uniform3fv(at('u_surface'), colors.surface)
    gl.uniform3fv(at('u_text'), colors.text)
    colors.picks.forEach((pick, index) => {
      gl.uniform3fv(at(`u_${'abcd'.charAt(index)}`), pick)
    })

    const now = performance.now()
    // Where each press was, and how many seconds ago.
    gl.uniform3fv(
      at('u_press[0]'),
      Array.from({ length: 8 }, (_, index) => {
        const press = interactive ? pointer.presses[index] : undefined

        return press
          ? [press.x * scale, height - press.y * scale, (now - press.at) / 1000]
          : [0, 0, 100]
      }).flat(),
    )
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  })

  return () => {
    end()
    stop()
    remove()
  }
}

/** Draws a fragment shader over its background, only while it is on screen. */
export function ShaderLayer({
  fragment,
  ...options
}: ShaderOptions & { fragment: string }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null)
  // A page may hold only so many WebGL contexts, so one out of sight gives its up.
  const onScreen = useOnScreen(ref)
  // Read on every frame, so changing an option does not start the drawing over.
  const latest = useRef(options)

  useLayoutEffect(() => {
    latest.current = options
  })

  useEffect(
    () =>
      onScreen && ref.current ? paint(ref.current, fragment, () => latest.current) : undefined,
    [fragment, onScreen],
  )

  return <span ref={ref} className="frontier-backdrop__draw" />
}
