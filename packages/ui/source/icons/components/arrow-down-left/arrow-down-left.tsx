import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 6L6 18' }],
  ['path', { d: 'M12.0 18h-6.0v-6.0' }],
]

/**
 * Points down left.
 */
export const ArrowDownLeft = createAnimatedIcon({ name: 'ArrowDownLeft', iconNode, ...ownMotion })
