import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M3 4h2l3 11h10l3-8H6' }],
  ['circle', { cx: 9, cy: 20, r: 1 }],
  ['circle', { cx: 17, cy: 20, r: 1 }],
]

/**
 * Represents a shopping cart.
 */
export const ShoppingCart = createIcon({ name: 'ShoppingCart', iconNode })
