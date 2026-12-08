import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 4v7a4 4 0 0 1-4 4H4' }],
  ['path', { d: 'M9 10l-5 5 5 5' }],
]

/**
 * Turns a corner.
 */
export const CornerDownLeft = createAnimatedIcon({ name: 'CornerDownLeft', iconNode, ...ownMotion })
