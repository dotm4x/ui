import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-justify-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3v18' }],
  ['rect', { x: 6, y: 6, width: 5, height: 12, rx: 1 }],
  ['rect', { x: 14, y: 6, width: 5, height: 8, rx: 1 }],
]

/**
 * Aligns items to a vertical line.
 */
export const AlignHorizontalJustifyStart = createAnimatedIcon({
  name: 'AlignHorizontalJustifyStart',
  iconNode,
  ...ownMotion,
})
