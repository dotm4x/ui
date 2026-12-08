import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-horizontal-justify-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 3v18' }],
  ['rect', { x: 5, y: 6, width: 5, height: 12, rx: 1 }],
  ['rect', { x: 13, y: 6, width: 5, height: 8, rx: 1 }],
]

/**
 * Aligns items to a vertical line.
 */
export const AlignHorizontalJustifyEnd = createAnimatedIcon({
  name: 'AlignHorizontalJustifyEnd',
  iconNode,
  ...ownMotion,
})
