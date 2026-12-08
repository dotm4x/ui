import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/train/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 14, rx: 4 }],
  ['path', { d: 'M5 10h14' }],
  ['path', { d: 'M9 13.5h.01' }],
  ['path', { d: 'M15 13.5h.01' }],
  ['path', { d: 'M8 17l-2 4' }],
  ['path', { d: 'M16 17l2 4' }],
]

/**
 * A train.
 */
export const Train = createAnimatedIcon({ name: 'Train', iconNode, ...ownMotion })
