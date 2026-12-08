import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { SilkBackgroundProps } from './types.js'

export type { SilkBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 p = gl_FragCoord.xy / u_size.y * 1.6;
  vec2 d = (gl_FragCoord.xy - u_pointer) / u_size.y;
  p += d * u_inside * 0.5 * exp(-dot(d, d) * 7.0);
  float t = u_time * 0.18;
  for (int i = 1; i < 4; i++) {
    float k = float(i);
    p.x += 0.6 / k * sin(k * 1.7 * p.y + t * k + 1.3);
    p.y += 0.5 / k * cos(k * 1.4 * p.x + t * 1.3);
  }
  float fold = 0.5 + 0.5 * sin(2.6 * (p.x + p.y));
  vec3 color = mix(u_surface, u_a, 0.08 + 0.55 * fold * fold);
  color = mix(color, mix(u_a, u_surface, 0.7), pow(fold, 10.0));
  gl_FragColor = vec4(color, 1.0);
}
`

const palette = [token('info')]

/** Folds of silk that flow and give way to the pointer. */
export const SilkBackground = forwardRef<HTMLDivElement, SilkBackgroundProps>(
  function SilkBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-silk-background', className)}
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
