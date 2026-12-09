import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shopping-basket/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 10h16l-1.5 9a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5z' }],
  ['path', { d: 'M8 10l4-6 4 6' }],
  ['path', { d: 'M9 14v3M12 14v3M15 14v3' }],
]

/**
 * A basket.
 */
export const ShoppingBasket = createAnimatedIcon({ name: 'ShoppingBasket', iconNode, ...ownMotion })
