import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/payment-card-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M18 14.5v5.0' }],
  ['path', { d: 'M15.5 17h5.0' }],
]

/**
 * Adds a card.
 */
export const PaymentCardPlus = createAnimatedIcon({
  name: 'PaymentCardPlus',
  iconNode,
  ...ownMotion,
})
