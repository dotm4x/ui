import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'
import { ShaderLayer } from '../../internal/primitives/backdrop/shader-layer.js'

import type { GlyphBackgroundProps } from './types.js'

export type { GlyphBackgroundProps } from './types.js'

const fragment = `
// Whether the pixel of a five by five character, kept as the bits of a number, is set.
float glyph(highp float n, vec2 at) {
  vec2 cell = floor(at * 6.0 - 0.5);
  if (cell.x < 0.0 || cell.x > 4.0 || cell.y < 0.0 || cell.y > 4.0) return 0.0;
  highp float bit = pow(2.0, cell.x + 5.0 * (4.0 - cell.y));
  return step(1.0, mod(floor((n + 0.5) / bit), 2.0));
}

void main() {
  float size = max(floor(u_size.y / 24.0), 9.0);
  vec2 cell = floor(gl_FragCoord.xy / size);
  vec2 p = cell * size / u_size.y;
  float t = u_time * 0.15;
  float v = fbm(p * 2.2 + vec2(t, -t * 0.6) + 1.5 * fbm(p * 1.6 - t));
  v = (v - 0.5) * 1.9 + 0.45;
  float d = distance(p, u_pointer / u_size.y);
  v += u_inside * 0.45 * exp(-d * d * 25.0);
  highp float n = 0.0;
  if (v > 0.300) n = 4096.0;
  if (v > 0.375) n = 131200.0;
  if (v > 0.450) n = 31744.0;
  if (v > 0.525) n = 4357252.0;
  if (v > 0.600) n = 22511061.0;
  if (v > 0.675) n = 15255086.0;
  if (v > 0.750) n = 11512810.0;
  if (v > 0.825) n = 31905710.0;
  float on = glyph(n, fract(gl_FragCoord.xy / size));
  vec3 tint = mix(u_text, u_success, smoothstep(0.6, 0.9, v));
  gl_FragColor = vec4(mix(u_surface, tint, on * clamp(v, 0.25, 0.85)), 1.0);
}
`

/** A field of characters that forms moving shapes. */
export const GlyphBackground = forwardRef<HTMLDivElement, GlyphBackgroundProps>(
  function GlyphBackground({ className, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-glyph-background', className)}
        layer={<ShaderLayer fragment={fragment} />}
      />
    )
  },
)
