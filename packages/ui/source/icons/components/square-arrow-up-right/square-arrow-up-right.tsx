import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 16L16 8' }],
  ['path', { d: 'M11.5 8h4.5v4.5' }],
]

/**
 * Goes up-right, in a square.
 */
export const SquareArrowUpRight = createAnimatedIcon({
  name: 'SquareArrowUpRight',
  iconNode,
  ...ownMotion,
})
