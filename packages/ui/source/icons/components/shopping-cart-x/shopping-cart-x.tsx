import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shopping-cart-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h2l2.5 11h10l2.5-8H6' }],
  ['path', { d: 'M10.5 8.0l5.0 5.0' }],
  ['path', { d: 'M15.5 8.0l-5.0 5.0' }],
  ['circle', { cx: 9, cy: 20, r: 1 }],
  ['circle', { cx: 17, cy: 20, r: 1 }],
]

/**
 * Empties the cart.
 */
export const ShoppingCartX = createAnimatedIcon({ name: 'ShoppingCartX', iconNode, ...ownMotion })
