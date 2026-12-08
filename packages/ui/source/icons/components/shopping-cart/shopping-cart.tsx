import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shopping-cart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h2l3 11h10l3-8H6' }],
  ['circle', { cx: 9, cy: 20, r: 1 }],
  ['circle', { cx: 17, cy: 20, r: 1 }],
]

/**
 * Represents a shopping cart.
 */
export const ShoppingCart = createAnimatedIcon({ name: 'ShoppingCart', iconNode, ...ownMotion })
