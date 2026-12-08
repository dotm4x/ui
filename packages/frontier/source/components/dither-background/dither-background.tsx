import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { DitherBackgroundProps } from './types.js'

export type { DitherBackgroundProps } from './types.js'

const fragment = `
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 cell = floor(gl_FragCoord.xy / 4.0);
  vec2 p = cell * 4.0 / u_size.y;
  float t = u_time * 0.12;
  float warp = fbm(p * 2.0 - t);
  float v = 0.5 + 0.5 * sin((p.y + 0.35 * sin(p.x * 2.0 + t * 3.0) + warp) * 7.0 - u_time * 0.6);
  v *= 0.3 + 0.9 * fbm(p * 1.5 + vec2(t, 0.0));
  float d = distance(p, u_pointer / u_size.y);
  v += u_inside * 0.7 * exp(-d * d * 30.0);
  float on = step(bayer8(cell) + 0.02, v);
  gl_FragColor = vec4(mix(u_surface, u_a, on * 0.8), 1.0);
}
`

const palette = [token('text')]

/** Waves drawn in pixels, the way old screens shaded. */
export const DitherBackground = forwardRef<HTMLDivElement, DitherBackgroundProps>(
  function DitherBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-dither-background', className)}
        layer={
          <ShaderLayer
            fragment={fragment}
            palette={palette}
            colors={colors}
            speed={speed}
            interactive={interactive}
          />
        }
      />
    )
  },
)
