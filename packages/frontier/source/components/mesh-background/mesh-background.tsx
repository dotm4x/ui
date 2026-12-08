import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { MeshBackgroundProps } from './types.js'

export type { MeshBackgroundProps } from './types.js'

const fragment = `
void add(vec2 p, vec2 center, vec3 tint, inout vec3 sum, inout float total) {
  vec2 d = p - center;
  float weight = exp(-dot(d, d) * 6.0);
  sum += tint * weight;
  total += weight;
}

void main() {
  float wide = u_size.x / u_size.y;
  vec2 p = gl_FragCoord.xy / u_size.y;
  p += 0.12 * vec2(fbm(p * 1.5 + u_time * 0.06), fbm(p * 1.5 - u_time * 0.05));
  float t = u_time * 0.25;
  vec3 sum = vec3(0.0);
  float total = 0.0;
  add(p, vec2(wide * (0.2 + 0.15 * sin(t)), 0.75 + 0.2 * cos(t * 1.3)), u_a, sum, total);
  add(p, vec2(wide * (0.75 + 0.2 * cos(t * 0.8)), 0.8 + 0.2 * sin(t * 1.1)), u_d, sum, total);
  add(p, vec2(wide * (0.3 + 0.2 * cos(t * 1.2 + 2.0)), 0.15 + 0.2 * sin(t * 0.7)), u_b, sum, total);
  add(p, vec2(wide * (0.85 + 0.15 * sin(t * 0.9 + 4.0)), 0.2 + 0.2 * cos(t)), u_c, sum, total);
  add(p, mix(vec2(-4.0), u_pointer / u_size.y, step(0.01, u_inside)), mix(u_b, u_a, 0.5), sum, total);
  vec3 color = mix(u_surface, sum / max(total, 0.001), 0.7 * smoothstep(0.0, 0.7, total));
  gl_FragColor = vec4(color + (hash(gl_FragCoord.xy) - 0.5) * 0.025, 1.0);
}
`

const palette = [
  token('info'),
  token('success'),
  token('danger'),
  'color-mix(in srgb, var(--frontier-color-info), var(--frontier-color-danger) 55%)',
]

/** Patches of color that melt into one another. */
export const MeshBackground = forwardRef<HTMLDivElement, MeshBackgroundProps>(
  function MeshBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-mesh-background', className)}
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
