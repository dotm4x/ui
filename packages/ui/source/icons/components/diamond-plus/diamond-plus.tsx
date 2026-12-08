import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diamond-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 9-9 9-9-9z' }],
  ['path', { d: 'M12 9v6' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * Adds in a diamond.
 */
export const DiamondPlus = createAnimatedIcon({ name: 'DiamondPlus', iconNode, ...ownMotion })
