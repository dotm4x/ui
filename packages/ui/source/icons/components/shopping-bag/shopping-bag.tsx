import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shopping-bag/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 8h14l-1 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M9 8V7a3 3 0 0 1 6 0v1' }],
]

/**
 * A shopping bag.
 */
export const ShoppingBag = createAnimatedIcon({ name: 'ShoppingBag', iconNode, ...ownMotion })
