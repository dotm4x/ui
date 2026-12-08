import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-right-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20v-6a4 4 0 0 1 4-4h11' }],
  ['path', { d: 'M15 5l4 5-4 5' }],
]

/**
 * Turns a corner.
 */
export const CornerRightUp = createAnimatedIcon({ name: 'CornerRightUp', iconNode, ...ownMotion })
