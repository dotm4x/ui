import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/milk-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6v4l2 3v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V10l2-3z' }],
  ['path', { d: 'M7 14h10' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Milk is off.
 */
export const MilkOff = createAnimatedIcon({ name: 'MilkOff', iconNode, ...ownMotion })
