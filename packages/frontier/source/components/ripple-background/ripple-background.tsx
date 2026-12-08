import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { RippleBackgroundProps } from './types.js'

export type { RippleBackgroundProps } from './types.js'

const fragment = `
float ring(vec2 p, vec2 at, float age) {
  float off = distance(p, at) - age * 0.45;
  return sin(off * 60.0) * exp(-off * off * 90.0) * exp(-age * 1.2);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_size.y;
  float wide = u_size.x / u_size.y;
  float h = 0.18 * sin(fbm(p * 2.5 + u_time * 0.08) * 14.0);
  for (int i = 0; i < 8; i++) h += ring(p, u_press[i].xy / u_size.y, u_press[i].z);
  // Rain, so the water is never still.
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float turn = u_time / 2.6 + k / 3.0;
    vec2 at = vec2(hash(vec2(floor(turn), k)) * wide, hash(vec2(k, floor(turn) + 9.0)));
    h += 0.5 * ring(p, at, fract(turn) * 2.6);
  }
  float d = distance(p, u_pointer / u_size.y);
  h += u_inside * 0.4 * sin(d * 70.0 - u_time * 9.0) * exp(-d * 10.0);
  vec3 color = mix(u_surface, u_a, clamp(0.2 + 0.3 * h, 0.0, 1.0));
  color = mix(color, mix(u_a, u_surface, 0.8), smoothstep(0.35, 0.9, h));
  gl_FragColor = vec4(color, 1.0);
}
`

const palette = [token('info')]

/** Water where drops fall, and every press leaves waves. */
export const RippleBackground = forwardRef<HTMLDivElement, RippleBackgroundProps>(
  function RippleBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-ripple-background', className)}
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
