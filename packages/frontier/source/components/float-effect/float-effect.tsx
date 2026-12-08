import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { FloatEffectProps } from './types.js'

import './float-effect.css'

export type { FloatEffectProps } from './types.js'

/** Content that bobs gently up and down. */
export const FloatEffect = forwardRef<HTMLDivElement, FloatEffectProps>(function FloatEffect(
  { distance = 8, duration = 4, className, style, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-float-effect', className)}
      style={
        {
          '--_far': `${String(distance)}px`,
          '--_time': `${String(duration)}s`,
          ...style,
        } as CSSProperties
      }
    />
  )
})
