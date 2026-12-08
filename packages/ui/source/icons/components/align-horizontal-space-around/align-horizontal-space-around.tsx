import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-space-around/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M21 4v16' }],
  ['rect', { x: 6, y: 7, width: 4, height: 10, rx: 2 }],
  ['rect', { x: 14, y: 7, width: 4, height: 10, rx: 2 }],
]

/**
 * Spaces horizontally around.
 */
export const AlignHorizontalSpaceAround = createAnimatedIcon({
  name: 'AlignHorizontalSpaceAround',
  iconNode,
  ...ownMotion,
})
