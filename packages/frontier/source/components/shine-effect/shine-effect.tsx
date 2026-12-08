import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { ShineEffectProps } from './types.js'

import './shine-effect.css'

export type { ShineEffectProps } from './types.js'

/** A band of light that sweeps across the content. */
export const ShineEffect = forwardRef<HTMLDivElement, ShineEffectProps>(function ShineEffect(
  { loop = false, className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-shine-effect', className)}
      data-loop={loop ? '' : undefined}
    />
  )
})
