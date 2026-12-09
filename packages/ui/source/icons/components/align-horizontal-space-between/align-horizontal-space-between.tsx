import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-space-between/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M21 4v16' }],
  ['rect', { x: 9, y: 6, width: 6, height: 12, rx: 1 }],
]

/**
 * Spaces horizontally.
 */
export const AlignHorizontalSpaceBetween = createAnimatedIcon({
  name: 'AlignHorizontalSpaceBetween',
  iconNode,
  ...ownMotion,
})
