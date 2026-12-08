import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { PlasmaBackgroundProps } from './types.js'

export type { PlasmaBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 p = gl_FragCoord.xy / u_size.y * 2.2;
  vec2 d = p - u_pointer / u_size.y * 2.2;
  float t = u_time * 0.22;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  float v = fbm(p + 3.5 * q + u_inside * 1.2 * exp(-dot(d, d) * 2.0));
  vec3 color = mix(u_info, u_danger, smoothstep(0.35, 0.65, q.x));
  color = mix(color, u_success, smoothstep(0.45, 0.75, q.y));
  // Deeper than the theme has them: its colors turn pastel in the dark.
  color = clamp(mix(vec3(dot(color, vec3(0.333))), color, 1.8), 0.0, 1.0) * (0.25 + 0.9 * v);
  float vein = pow(1.0 - abs(2.0 * fract(v * 5.0) - 1.0), 8.0);
  color += vein * 0.35;
  gl_FragColor = vec4(mix(u_surface, color, 0.92), 1.0);
}
`

/** Saturated energy that churns behind the content. */
export const PlasmaBackground = forwardRef<HTMLDivElement, PlasmaBackgroundProps>(
  function PlasmaBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-plasma-background', className)}
        layer={<ShaderLayer fragment={fragment} />}
      />
    )
  },
)
