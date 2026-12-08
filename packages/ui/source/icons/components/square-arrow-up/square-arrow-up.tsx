import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 16L12 8' }],
  ['path', { d: 'M9 11l3 -3 3 3' }],
]

/**
 * Goes up, in a square.
 */
export const SquareArrowUp = createAnimatedIcon({ name: 'SquareArrowUp', iconNode, ...ownMotion })
