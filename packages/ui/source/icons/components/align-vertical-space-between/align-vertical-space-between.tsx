import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-space-between/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3h16' }],
  ['path', { d: 'M4 21h16' }],
  ['rect', { x: 6, y: 9, width: 12, height: 6, rx: 1 }],
]

/**
 * Spaces vertically.
 */
export const AlignVerticalSpaceBetween = createAnimatedIcon({
  name: 'AlignVerticalSpaceBetween',
  iconNode,
  ...ownMotion,
})
