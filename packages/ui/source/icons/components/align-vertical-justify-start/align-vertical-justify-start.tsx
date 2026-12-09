import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-justify-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3h18' }],
  ['rect', { x: 6, y: 6, width: 12, height: 5, rx: 1 }],
  ['rect', { x: 6, y: 14, width: 8, height: 5, rx: 1 }],
]

/**
 * Aligns items to a horizontal line.
 */
export const AlignVerticalJustifyStart = createAnimatedIcon({
  name: 'AlignVerticalJustifyStart',
  iconNode,
  ...ownMotion,
})
