import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 6L18 18' }],
  ['path', { d: 'M12.0 18h6.0v-6.0' }],
]

/**
 * Points down right.
 */
export const ArrowDownRight = createAnimatedIcon({ name: 'ArrowDownRight', iconNode, ...ownMotion })
