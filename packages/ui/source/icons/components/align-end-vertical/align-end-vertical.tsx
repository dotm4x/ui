import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-end-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 3v18' }],
  ['rect', { x: 4, y: 6, width: 12, height: 4, rx: 1 }],
  ['rect', { x: 8, y: 14, width: 8, height: 4, rx: 1 }],
]

/**
 * Aligns to the right.
 */
export const AlignEndVertical = createAnimatedIcon({
  name: 'AlignEndVertical',
  iconNode,
  ...ownMotion,
})
