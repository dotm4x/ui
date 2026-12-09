import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-left-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 20v-6a4 4 0 0 0-4-4H5' }],
  ['path', { d: 'M9 5l-4 5 4 5' }],
]

/**
 * Turns a corner.
 */
export const CornerLeftUp = createAnimatedIcon({ name: 'CornerLeftUp', iconNode, ...ownMotion })
