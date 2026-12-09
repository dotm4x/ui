import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-vertical-justify-end/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21h18' }],
  ['rect', { x: 6, y: 5, width: 12, height: 5, rx: 1 }],
  ['rect', { x: 6, y: 13, width: 8, height: 5, rx: 1 }],
]

/**
 * Aligns items to a horizontal line.
 */
export const AlignVerticalJustifyEnd = createAnimatedIcon({
  name: 'AlignVerticalJustifyEnd',
  iconNode,
  ...ownMotion,
})
