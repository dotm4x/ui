import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-right-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v6a4 4 0 0 0 4 4h11' }],
  ['path', { d: 'M15 9l4 5-4 5' }],
]

/**
 * Turns a corner.
 */
export const CornerRightDown = createAnimatedIcon({
  name: 'CornerRightDown',
  iconNode,
  ...ownMotion,
})
