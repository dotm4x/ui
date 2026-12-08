import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { RaysBackgroundProps } from './types.js'

export type { RaysBackgroundProps } from './types.js'

const fragment = `
void main() {
  float wide = u_size.x / u_size.y;
  vec2 p = gl_FragCoord.xy / u_size.y;
  vec2 from = vec2(mix(wide * 0.5, u_pointer.x / u_size.y, u_inside * 0.6), 1.3);
  vec2 d = p - from;
  float angle = atan(d.x, -d.y);
  float beam = 0.6 * noise(vec2(angle * 13.0 + u_time * 0.35, 0.0)) + 0.4 * noise(vec2(angle * 29.0 - u_time * 0.5, 5.0));
  beam = smoothstep(0.38, 0.85, beam);
  float far = length(d);
  float light = clamp(beam * exp(-far * 1.2) * 1.9 + exp(-far * far * 6.0), 0.0, 1.0);
  vec3 color = mix(u_surface, u_a, light * 0.75);
  // Dust, seen only where the light falls.
  vec2 dust = p * 40.0 + vec2(sin(u_time * 0.2), u_time * 0.5);
  float mote = step(0.975, hash(floor(dust))) * smoothstep(0.3, 0.05, length(fract(dust) - 0.5));
  color = mix(color, u_text, mote * light * 0.6);
  gl_FragColor = vec4(color, 1.0);
}
`

const palette = [token('info')]

/** Beams of light that fall from above. */
export const RaysBackground = forwardRef<HTMLDivElement, RaysBackgroundProps>(
  function RaysBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-rays-background', className)}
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
