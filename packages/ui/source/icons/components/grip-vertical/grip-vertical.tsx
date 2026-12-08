import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grip-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 5, r: 1 }],
  ['circle', { cx: 9, cy: 12, r: 1 }],
  ['circle', { cx: 9, cy: 19, r: 1 }],
  ['circle', { cx: 15, cy: 5, r: 1 }],
  ['circle', { cx: 15, cy: 12, r: 1 }],
  ['circle', { cx: 15, cy: 19, r: 1 }],
]

/**
 * Marks a handle that is dragged to move something.
 */
export const GripVertical = createAnimatedIcon({ name: 'GripVertical', iconNode, ...ownMotion })
