import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gap-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 5, rx: 1 }],
  ['rect', { x: 3, y: 16, width: 18, height: 5, rx: 1 }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Vertical gap.
 */
export const GapVertical = createAnimatedIcon({ name: 'GapVertical', iconNode, ...ownMotion })
