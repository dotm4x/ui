import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { TopographyBackgroundProps } from './types.js'

export type { TopographyBackgroundProps } from './types.js'

const fragment = `
float height(vec2 p) {
  vec2 d = p - u_pointer / u_size.y * 2.4;
  vec2 q = p + vec2(u_time * 0.04, 0.0) + 0.5 * noise(p - u_time * 0.07);
  // Two layers only, so the lines run smooth.
  return 0.65 * noise(q) + 0.25 * noise(q * 2.1 + 17.0)
    - u_inside * 0.2 * exp(-dot(d, d) * 3.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_size.y * 2.4;
  float step_ = 2.4 / u_size.y;
  float h = height(p) * 14.0;
  vec2 slope = vec2(height(p + vec2(step_, 0.0)), height(p + vec2(0.0, step_))) * 14.0 - h;
  // How many pixels away the nearest contour is, so every line is as thin as the others.
  float away = abs(fract(h + 0.5) - 0.5) / max(length(slope), 0.002);
  float major = step(mod(floor(h + 0.5), 4.0), 0.5);
  float line = 1.0 - smoothstep(0.4 + major * 0.8, 1.6 + major * 0.8, away);
  gl_FragColor = vec4(mix(u_surface, u_a, line * (0.18 + 0.22 * major)), 1.0);
}
`

const palette = [token('text')]

/** Contour lines of a map that breathes and sinks under the pointer. */
export const TopographyBackground = forwardRef<HTMLDivElement, TopographyBackgroundProps>(
  function TopographyBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-topography-background', className)}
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
