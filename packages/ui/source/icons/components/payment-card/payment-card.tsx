import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/payment-card/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M2 10h20' }],
  ['path', { d: 'M6 15h4' }],
]

/**
 * A payment card.
 */
export const PaymentCard = createAnimatedIcon({ name: 'PaymentCard', iconNode, ...ownMotion })
