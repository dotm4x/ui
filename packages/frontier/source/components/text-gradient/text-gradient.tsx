import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextGradientProps } from './types.js'

import './text-gradient.css'

export type { TextGradientProps } from './types.js'

/** Text filled with colors that slide through it. */
export const TextGradient = forwardRef<HTMLSpanElement, TextGradientProps>(function TextGradient(
  { colors, speed = 1, className, style, ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      className={classNames('frontier-text-gradient', className)}
      style={
        {
          // The first again at the end, so the loop has no seam.
          '--_colors': colors && [...colors, colors[0]].join(', '),
          '--_time': `${String(5 / (speed || 1))}s`,
          '--_state': speed === 0 ? 'paused' : undefined,
          ...style,
        } as CSSProperties
      }
    />
  )
})
