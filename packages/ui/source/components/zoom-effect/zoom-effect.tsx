import { forwardRef } from 'react'

import { Entrance } from '../../internal/primitives/entrance/entrance.js'

import type { ZoomEffectProps } from './types.js'

export type { ZoomEffectProps } from './types.js'

/** Content that grows into place as it comes into view. */
export const ZoomEffect = forwardRef<HTMLDivElement, ZoomEffectProps>(function ZoomEffect(
  { from = 0.8, ...props },
  ref,
) {
  return <Entrance {...props} ref={ref} from={{ opacity: 0, scale: String(from) }} />
})
