import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diamond-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 9-9 9-9-9z' }],
  ['path', { d: 'M9 9l6 6' }],
  ['path', { d: 'M15 9l-6 6' }],
]

/**
 * Closes in a diamond.
 */
export const DiamondX = createAnimatedIcon({ name: 'DiamondX', iconNode, ...ownMotion })
