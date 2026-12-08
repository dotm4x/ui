import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { BlackHoleBackgroundProps } from './types.js'

export type { BlackHoleBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_size) / u_size.y;
  // Above the middle, which is where the content usually is.
  p -= mix(vec2(0.0, 0.17), (u_pointer - 0.5 * u_size) / u_size.y * 0.5, 0.6 * u_inside);
  float r = max(length(p), 0.001);
  vec2 out_ = p / r;
  // What is behind is seen pulled around the hole.
  float twist = 0.12 / (r + 0.05);
  vec2 q = mat2(cos(twist), -sin(twist), sin(twist), cos(twist)) * (p - out_ * 0.025 / r);
  vec3 color = u_surface;
  color = mix(color, u_info, 0.28 * smoothstep(0.45, 0.8, fbm(q * 3.0 + u_time * 0.03)));
  vec2 sky = q * 38.0;
  float star = step(0.93, hash(floor(sky))) * smoothstep(0.35, 0.05, length(fract(sky) - 0.5));
  color = mix(color, u_text, star);
  float spin = atan(p.y, p.x) + 0.8 / (r + 0.1) - u_time * 0.9;
  float matter = fbm(vec2(cos(spin), sin(spin)) * 2.5 + r * 18.0);
  float disk = exp(-pow((r - 0.2) * 11.0, 2.0)) * (0.3 + 1.4 * matter);
  color = mix(color, mix(u_danger, vec3(1.0, 0.74, 0.36), matter), clamp(disk, 0.0, 1.0));
  color = mix(color, vec3(1.0, 0.86, 0.6), exp(-pow((r - 0.122) * 90.0, 2.0)));
  color = mix(vec3(0.01), color, smoothstep(0.108, 0.12, r));
  gl_FragColor = vec4(color, 1.0);
}
`

/** A black hole that bends the stars behind it. */
export const BlackHoleBackground = forwardRef<HTMLDivElement, BlackHoleBackgroundProps>(
  function BlackHoleBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-black-hole-background', className)}
        layer={<ShaderLayer fragment={fragment} />}
      />
    )
  },
)
