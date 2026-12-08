import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diamond-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 9-9 9-9-9z' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * Removes in a diamond.
 */
export const DiamondMinus = createAnimatedIcon({ name: 'DiamondMinus', iconNode, ...ownMotion })
