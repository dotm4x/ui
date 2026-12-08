import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 20v-7a4 4 0 0 0-4-4H4' }],
  ['path', { d: 'M9 14L4 9l5-5' }],
]

/**
 * Turns a corner.
 */
export const CornerUpLeft = createAnimatedIcon({ name: 'CornerUpLeft', iconNode, ...ownMotion })
