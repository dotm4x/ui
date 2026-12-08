import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { BubbleBackgroundProps } from './types.js'

export type { BubbleBackgroundProps } from './types.js'

const fragment = `
void bubble(vec2 p, vec2 center, float radius, vec3 tint, float much, inout vec3 color) {
  color = mix(color, tint, smoothstep(radius, radius * 0.1, distance(p, center)) * much);
}

void main() {
  float wide = u_size.x / u_size.y;
  vec2 p = gl_FragCoord.xy / u_size.y;
  float t = u_time * 0.3;
  vec3 color = mix(u_surface, u_a, 0.3);
  bubble(p, vec2(wide * (0.25 + 0.2 * sin(t)), 0.4 + 0.35 * cos(t * 0.8)), 0.85, u_a, 0.8, color);
  bubble(p, vec2(wide * (0.75 + 0.2 * cos(t * 0.9)), 0.7 + 0.3 * sin(t * 1.1)), 0.8, u_b, 0.75, color);
  bubble(p, vec2(wide * (0.5 + 0.35 * sin(t * 0.7 + 2.0)), 0.15 + 0.25 * cos(t * 1.3)), 0.7, u_c, 0.75, color);
  bubble(p, vec2(wide * (0.6 + 0.3 * cos(t * 1.2 + 4.0)), 0.5 + 0.4 * sin(t * 0.6)), 0.55, mix(u_a, u_b, 0.5), 0.7, color);
  bubble(p, u_pointer / u_size.y, 0.45, u_c, 0.8 * u_inside, color);
  // A grain of noise, or the soft edges show as bands.
  gl_FragColor = vec4(color + (hash(gl_FragCoord.xy) - 0.5) * 0.02, 1.0);
}
`

const palette = [
  token('info'),
  'color-mix(in srgb, var(--frontier-color-info), var(--frontier-color-danger) 55%)',
  token('danger'),
]

/** Large soft bubbles of color that drift, with one that follows the pointer. */
export const BubbleBackground = forwardRef<HTMLDivElement, BubbleBackgroundProps>(
  function BubbleBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-bubble-background', className)}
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
