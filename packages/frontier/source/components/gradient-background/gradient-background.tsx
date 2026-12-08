import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'

import type { GradientBackgroundProps } from './types.js'

import './gradient-background.css'

export type { GradientBackgroundProps } from './types.js'

/** A gradient that slides slowly from one color to the next. */
export const GradientBackground = forwardRef<HTMLDivElement, GradientBackgroundProps>(
  function GradientBackground({ className, colors, speed = 1, style, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-gradient-background', className)}
        style={
          {
            '--_a': colors?.[0],
            '--_b': colors?.[1],
            '--_c': colors?.[2],
            '--_time': `${String(16 / (speed || 1))}s`,
            '--_state': speed === 0 ? 'paused' : undefined,
            ...style,
          } as CSSProperties
        }
        layer={<span className="frontier-gradient-background__paint" />}
      />
    )
  },
)
