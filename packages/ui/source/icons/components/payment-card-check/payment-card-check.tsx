import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/payment-card-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8' }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M14.4 17l2.25 2.25 4.5 -4.5' }],
]

/**
 * A payment that passed.
 */
export const PaymentCardCheck = createAnimatedIcon({
  name: 'PaymentCardCheck',
  iconNode,
  ...ownMotion,
})
