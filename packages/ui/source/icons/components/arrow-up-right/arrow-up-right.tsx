import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 18L18 6' }],
  ['path', { d: 'M12.0 6h6.0v6.0' }],
]

/**
 * Points up right.
 */
export const ArrowUpRight = createAnimatedIcon({ name: 'ArrowUpRight', iconNode, ...ownMotion })
