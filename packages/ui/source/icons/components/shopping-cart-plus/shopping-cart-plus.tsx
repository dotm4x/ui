import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shopping-cart-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h2l2.5 11h10l2.5-8H6' }],
  ['path', { d: 'M13 8.0v5.0' }],
  ['path', { d: 'M10.5 10.5h5.0' }],
  ['circle', { cx: 9, cy: 20, r: 1 }],
  ['circle', { cx: 17, cy: 20, r: 1 }],
]

/**
 * Adds to the cart.
 */
export const ShoppingCartPlus = createAnimatedIcon({
  name: 'ShoppingCartPlus',
  iconNode,
  ...ownMotion,
})
