import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { GlyphBackgroundProps } from './types.js'

export type { GlyphBackgroundProps } from './types.js'

const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

const fragment = `
uniform sampler2D u_atlas;
uniform vec2 u_cell;
uniform float u_count;

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, u_size.y - gl_FragCoord.y);
  vec2 index = floor(pixel / u_cell);
  vec2 at = (index + 0.5) * u_cell / u_size.y;
  // Slow clouds pass over the letters and bring patches of them out.
  float cloud = fbm(at * 2.4 + vec2(u_time * 0.06, -u_time * 0.03) + 0.7 * fbm(at * 3.5 - u_time * 0.04));
  // Most of the field stays nearly dark, so what sits on it reads well.
  float lit = pow(smoothstep(0.46, 0.76, cloud), 2.0);
  float d = distance(at, vec2(u_pointer.x, u_size.y - u_pointer.y) / u_size.y);
  float near = u_inside * exp(-d * d * 28.0);
  float ring = 0.0;
  for (int i = 0; i < 8; i++) {
    vec2 from = vec2(u_press[i].x, u_size.y - u_press[i].y) / u_size.y;
    float off = distance(at, from) - u_press[i].z * 0.7;
    ring = max(ring, exp(-off * off * 500.0) * exp(-u_press[i].z * 1.4));
  }
  // Each letter turns into another now and then, at its own pace.
  float seed = hash(index);
  float turn = mod(floor(u_time * (0.1 + 0.6 * seed * seed) + seed * 40.0), 61.0);
  float which = floor(hash(index + turn * 0.37) * u_count);
  vec2 local = fract(pixel / u_cell);
  float ink = texture2D(u_atlas, vec2((which + local.x) / u_count, local.y)).a;
  vec3 color = mix(u_surface, u_a, ink * clamp(0.035 + 0.4 * lit + 0.35 * near, 0.0, 0.6));
  gl_FragColor = vec4(mix(color, u_b, ink * clamp(ring + 0.7 * near, 0.0, 1.0)), 1.0);
}
`

const palette = [token('text'), token('info')]

/** A field of characters that comes out of the dark and answers the pointer. */
export const GlyphBackground = forwardRef<HTMLDivElement, GlyphBackgroundProps>(
  function GlyphBackground(
    { className, colors, speed, interactive, characters = alphabet, fontSize = 14, ...props },
    ref,
  ) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-glyph-background', className)}
        layer={
          <ShaderLayer
            fragment={fragment}
            palette={palette}
            colors={colors}
            speed={speed}
            interactive={interactive}
            glyphs={{ characters, size: fontSize }}
          />
        }
      />
    )
  },
)
