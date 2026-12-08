import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { RetroGridBackgroundProps } from './types.js'

export type { RetroGridBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  float wide = u_size.x / u_size.y;
  float horizon = 0.52;
  float turn = (u_pointer.x / u_size.x - 0.5) * u_inside;
  float depth = horizon - uv.y;
  vec3 color = u_surface;
  if (depth > 0.0) {
    float z = 0.2 / (depth + 0.004);
    vec2 cell = vec2((uv.x - 0.5) * wide * z * 5.0 + turn * 3.0, z * 4.0 + u_time * 1.4);
    vec2 pixel = vec2(z * 5.0, 0.8 / (depth * depth + 0.0001)) / u_size.y;
    vec2 away = abs(fract(cell + 0.5) - 0.5) / pixel;
    float line = max(1.0 - smoothstep(0.4, 1.6, away.x), 1.0 - smoothstep(0.4, 1.6, away.y));
    color = mix(color, u_info, line * smoothstep(0.0, 0.2, depth) * 0.9);
  } else {
    vec2 s = (uv - vec2(0.5 - turn * 0.06, horizon + 0.12)) * vec2(wide, 1.0);
    float disc = 1.0 - smoothstep(0.215, 0.22, length(s));
    float slat = step(0.35 + min(s.y * 4.0, 0.4), fract(s.y * 22.0 - u_time * 0.3) + step(0.04, s.y));
    color = mix(color, mix(u_danger, vec3(1.0, 0.72, 0.3), clamp(s.y * 3.0 + 0.4, 0.0, 1.0)), disc * slat);
  }
  color = mix(color, u_danger, 0.4 * exp(-abs(depth) * 22.0));
  gl_FragColor = vec4(color, 1.0);
}
`

/** A floor of lines that runs to a setting sun. */
export const RetroGridBackground = forwardRef<HTMLDivElement, RetroGridBackgroundProps>(
  function RetroGridBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-retro-grid-background', className)}
        layer={<ShaderLayer fragment={fragment} />}
      />
    )
  },
)
