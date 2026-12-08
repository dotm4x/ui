import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { AuroraBackgroundProps } from './types.js'

export type { AuroraBackgroundProps } from './types.js'

const fragment = `
void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  float x = uv.x * u_size.x / u_size.y;
  float lean = (u_pointer.x / u_size.x - uv.x) * u_inside;
  vec3 color = u_surface;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float base = 0.18 + 0.15 * k + 0.9 * (fbm(vec2(x * 1.5 + k * 7.0, u_time * 0.09)) - 0.45);
    float above = uv.y - base - 0.05 * exp(-lean * lean * 30.0) * u_inside;
    float curtain = smoothstep(-0.1, 0.03, above) * exp(-max(above, 0.0) * 6.5);
    float rays = 0.25 + 1.1 * noise(vec2(x * 16.0 + 6.0 * fbm(vec2(x * 2.0, u_time * 0.12)) + k * 31.0, u_time * 0.3));
    vec3 tint = i == 0 ? u_a : i == 1 ? u_b : u_c;
    color = mix(color, tint, clamp(curtain * rays * 0.85, 0.0, 1.0));
  }
  gl_FragColor = vec4(color, 1.0);
}
`

const palette = [
  token('success'),
  token('info'),
  'color-mix(in srgb, var(--frontier-color-info), var(--frontier-color-danger) 55%)',
]

/** Curtains of northern light behind the content. */
export const AuroraBackground = forwardRef<HTMLDivElement, AuroraBackgroundProps>(
  function AuroraBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-aurora-background', className)}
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
