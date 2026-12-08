import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { token } from '../../internal/primitives/backdrop/colors.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { MetaballsBackgroundProps } from './types.js'

export type { MetaballsBackgroundProps } from './types.js'

const fragment = `
void add(vec2 p, vec2 center, float radius, inout float field, inout vec2 slope) {
  vec2 d = p - center;
  float square = dot(d, d) + 0.001;
  float part = radius * radius / square;
  field += part;
  slope -= d * part / square;
}

void main() {
  float wide = u_size.x / u_size.y;
  vec2 p = gl_FragCoord.xy / u_size.y;
  float t = u_time * 0.5;
  float field = 0.0;
  vec2 slope = vec2(0.0);
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    vec2 center = vec2(
      wide * (0.5 + 0.4 * sin(t * (0.45 + 0.08 * k) + k * 2.3)),
      0.5 + 0.34 * cos(t * (0.6 + 0.05 * k) + k * 1.7));
    add(p, center, 0.075 + 0.035 * sin(k * 3.1), field, slope);
  }
  add(p, u_pointer / u_size.y, 0.09 * u_inside, field, slope);
  vec2 tilt = -slope / (field * field) * 0.13;
  vec3 normal = normalize(vec3(tilt, 1.0));
  float sheen = 0.5 + 0.5 * sin(normal.y * 4.0 + normal.x * 2.5);
  vec3 metal = mix(u_a, u_surface, 0.15 + 0.55 * sheen);
  metal += pow(max(dot(normal, normalize(vec3(-0.5, 0.7, 0.6))), 0.0), 24.0) * 0.7;
  metal = mix(metal, u_b, 0.12);
  gl_FragColor = vec4(mix(u_surface, metal, smoothstep(0.97, 1.05, field)), 1.0);
}
`

const palette = [token('text'), token('info')]

/** Drops of mercury that merge and come apart. */
export const MetaballsBackground = forwardRef<HTMLDivElement, MetaballsBackgroundProps>(
  function MetaballsBackground({ className, colors, speed, interactive, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-metaballs-background', className)}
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
