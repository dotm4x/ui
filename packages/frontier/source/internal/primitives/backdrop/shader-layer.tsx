import { type ReactElement, useEffect, useRef } from 'react'

import { themeColors } from './colors.js'
import { trackPointer } from './pointer.js'
import { animateFrames, useOnScreen } from './use-frames.js'

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

// What every shader is given, with the noise most of them are made of.
const head = `precision mediump float;
uniform vec2 u_size, u_pointer;
uniform float u_time, u_inside;
uniform vec3 u_surface, u_text, u_info, u_success, u_danger, u_press[8];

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
function paint(host: HTMLElement, fragment: string): () => void {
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
  let colors = themeColors(host)
  let read = 0
  let inside = 0

  const end = animateFrames((time) => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.5)
    const width = Math.round(canvas.clientWidth * scale)
    const height = Math.round(canvas.clientHeight * scale)

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    }

    // The theme can change under it.
    if (time - read > 0.5) {
      colors = themeColors(host)
      read = time
    }

    gl.uniform2f(at('u_size'), width, height)
    gl.uniform1f(at('u_time'), time)
    // Eased, so nothing jumps when the pointer comes or goes.
    inside += ((pointer.inside ? 1 : 0) - inside) * 0.08
    gl.uniform1f(at('u_inside'), inside)
    gl.uniform2f(at('u_pointer'), pointer.x * scale, height - pointer.y * scale)

    for (const [name, color] of Object.entries(colors)) {
      gl.uniform3fv(at(`u_${name}`), color)
    }

    const now = performance.now()
    // Where each press was, and how many seconds ago.
    gl.uniform3fv(
      at('u_press[0]'),
      Array.from({ length: 8 }, (_, index) => {
        const press = pointer.presses[index]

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
export function ShaderLayer({ fragment }: { fragment: string }): ReactElement {
  const ref = useRef<HTMLSpanElement>(null)
  // A page may hold only so many WebGL contexts, so one out of sight gives its up.
  const onScreen = useOnScreen(ref)

  useEffect(
    () => (onScreen && ref.current ? paint(ref.current, fragment) : undefined),
    [fragment, onScreen],
  )

  return <span ref={ref} className="frontier-backdrop__draw" />
}
