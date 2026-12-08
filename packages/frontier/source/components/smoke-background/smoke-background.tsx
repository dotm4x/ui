import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { SmokeBackgroundProps } from './types.js'

export type { SmokeBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 p = gl_FragCoord.xy / u_size.y;
  vec2 pointer = u_pointer / u_size.y;
  vec2 d = p - pointer;
  float near = u_inside * exp(-dot(d, d) * 14.0);
  float turn = near * 3.0;
  p = pointer + mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * d * (1.0 + near * 0.8);
  float t = u_time * 0.12;
  vec2 q = vec2(fbm(p * 2.0 + vec2(0.0, -t)), fbm(p * 2.0 + vec2(3.1, -t * 1.4)));
  float v = fbm(p * 2.2 + 2.4 * q + vec2(0.0, -t * 2.0));
  float density = smoothstep(0.32, 0.82, v) * (1.0 - near * 0.7);
  density *= 1.0 - 0.45 * gl_FragCoord.y / u_size.y;
  gl_FragColor = vec4(mix(u_surface, u_a, density * 0.65), 1.0);
}
`

const palette = [token('text')]

/** Smoke that rises and swirls away from the pointer. */
export const SmokeBackground = forwardRef<HTMLDivElement, SmokeBackgroundProps>(
  function SmokeBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-smoke-background', className)}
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
