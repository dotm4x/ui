import { forwardRef } from 'react'

import { Entrance } from '../../internal/primitives/entrance/entrance.js'

import type { BlurEffectProps } from './types.js'

export type { BlurEffectProps } from './types.js'

/** Content that comes into focus as it comes into view. */
export const BlurEffect = forwardRef<HTMLDivElement, BlurEffectProps>(function BlurEffect(
  { amount = 10, ...props },
  ref,
) {
  return (
    <Entrance {...props} ref={ref} from={{ opacity: 0, filter: `blur(${String(amount)}px)` }} />
  )
})
