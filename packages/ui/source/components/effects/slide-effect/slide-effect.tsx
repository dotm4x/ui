import { forwardRef } from 'react'

import { Entrance } from '../../internal/primitives/entrance/entrance.js'

import type { SlideEffectProps } from './types.js'

export type { SlideEffectProps } from './types.js'

function offset(direction: 'up' | 'down' | 'left' | 'right', distance: number): string {
  const along = direction === 'up' || direction === 'left' ? distance : -distance

  return direction === 'left' || direction === 'right'
    ? `${String(along)}px 0`
    : `0 ${String(along)}px`
}

/** Content that slides into place as it comes into view. */
export const SlideEffect = forwardRef<HTMLDivElement, SlideEffectProps>(function SlideEffect(
  { direction = 'up', distance = 32, ...props },
  ref,
) {
  return (
    <Entrance {...props} ref={ref} from={{ opacity: 0, translate: offset(direction, distance) }} />
  )
})
