import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-left-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 4v6a4 4 0 0 1-4 4H5' }],
  ['path', { d: 'M9 9l-4 5 4 5' }],
]

/**
 * Turns a corner.
 */
export const CornerLeftDown = createAnimatedIcon({ name: 'CornerLeftDown', iconNode, ...ownMotion })
