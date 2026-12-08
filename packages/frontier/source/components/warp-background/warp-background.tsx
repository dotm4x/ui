import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { WarpBackgroundProps } from './types.js'

export type { WarpBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_size) / u_size.y;
  p -= (u_pointer - 0.5 * u_size) / u_size.y * 0.25 * u_inside;
  float around = atan(p.y, p.x) / 6.28318 + 0.5;
  float r = length(p);
  vec3 color = u_surface;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float lanes = 70.0 + 45.0 * k;
    float lane = floor(around * lanes);
    float chance = hash(vec2(lane, k));
    float depth = fract(chance * 7.0 + u_time * (0.2 + 0.3 * chance));
    float head = depth * depth * 1.4;
    float tail = 0.02 + head * 0.45;
    float streak = smoothstep(head - tail, head, r) * step(r, head);
    float thin = 1.0 - smoothstep(0.08, 0.3, abs(fract(around * lanes) - 0.5));
    float lit = step(0.5, hash(vec2(chance, k + 3.0)));
    vec3 tint = mix(u_text, u_info, step(0.6, hash(vec2(k, lane))));
    color = mix(color, tint, streak * thin * lit * smoothstep(0.02, 0.25, r));
  }
  color = mix(color, u_info, 0.35 * exp(-r * 9.0));
  gl_FragColor = vec4(color, 1.0);
}
`

/** Stars rushing past at the speed of light. */
export const WarpBackground = forwardRef<HTMLDivElement, WarpBackgroundProps>(
  function WarpBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-warp-background', className)}
        layer={<ShaderLayer fragment={fragment} />}
      />
    )
  },
)
