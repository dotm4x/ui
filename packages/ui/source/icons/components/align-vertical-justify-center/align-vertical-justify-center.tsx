import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-justify-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18' }],
  ['rect', { x: 6, y: 5, width: 12, height: 4, rx: 1 }],
  ['rect', { x: 8, y: 15, width: 8, height: 4, rx: 1 }],
]

/**
 * Aligns items to a horizontal line.
 */
export const AlignVerticalJustifyCenter = createAnimatedIcon({
  name: 'AlignVerticalJustifyCenter',
  iconNode,
  ...ownMotion,
})
