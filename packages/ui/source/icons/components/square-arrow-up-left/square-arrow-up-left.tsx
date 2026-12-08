import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M16 16L8 8' }],
  ['path', { d: 'M12.5 8h-4.5v4.5' }],
]

/**
 * Goes up-left, in a square.
 */
export const SquareArrowUpLeft = createAnimatedIcon({
  name: 'SquareArrowUpLeft',
  iconNode,
  ...ownMotion,
})
