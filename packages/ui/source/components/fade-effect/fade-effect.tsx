import { forwardRef } from 'react'

import { Entrance } from '../../internal/primitives/entrance/entrance.js'

import type { FadeEffectProps } from './types.js'

export type { FadeEffectProps } from './types.js'

/** Content that fades in as it comes into view. */
export const FadeEffect = forwardRef<HTMLDivElement, FadeEffectProps>(function FadeEffect(
  { ...props },
  ref,
) {
  return <Entrance {...props} ref={ref} from={{ opacity: 0 }} />
})
