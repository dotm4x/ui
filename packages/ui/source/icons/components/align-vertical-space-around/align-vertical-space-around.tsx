import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-space-around/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3h16' }],
  ['path', { d: 'M4 21h16' }],
  ['rect', { x: 7, y: 6, width: 10, height: 4, rx: 2 }],
  ['rect', { x: 7, y: 14, width: 10, height: 4, rx: 2 }],
]

/**
 * Spaces vertically around.
 */
export const AlignVerticalSpaceAround = createAnimatedIcon({
  name: 'AlignVerticalSpaceAround',
  iconNode,
  ...ownMotion,
})
