import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/payment-card-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M15.5 14.5l5.0 5.0' }],
  ['path', { d: 'M20.5 14.5l-5.0 5.0' }],
]

/**
 * A card that failed.
 */
export const PaymentCardX = createAnimatedIcon({ name: 'PaymentCardX', iconNode, ...ownMotion })
