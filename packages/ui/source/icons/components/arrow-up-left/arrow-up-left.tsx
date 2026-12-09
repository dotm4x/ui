import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 18L6 6' }],
  ['path', { d: 'M12.0 6h-6.0v6.0' }],
]

/**
 * Points up left.
 */
export const ArrowUpLeft = createAnimatedIcon({ name: 'ArrowUpLeft', iconNode, ...ownMotion })
