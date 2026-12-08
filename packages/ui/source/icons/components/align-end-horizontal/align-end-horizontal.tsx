import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-end-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 20h18' }],
  ['rect', { x: 6, y: 4, width: 4, height: 12, rx: 1 }],
  ['rect', { x: 14, y: 8, width: 4, height: 8, rx: 1 }],
]

/**
 * Aligns to the bottom.
 */
export const AlignEndHorizontal = createAnimatedIcon({
  name: 'AlignEndHorizontal',
  iconNode,
  ...ownMotion,
})
