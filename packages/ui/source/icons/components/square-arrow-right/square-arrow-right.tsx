import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 12L16 12' }],
  ['path', { d: 'M13 9l3 3 -3 3' }],
]

/**
 * Goes right, in a square.
 */
export const SquareArrowRight = createAnimatedIcon({
  name: 'SquareArrowRight',
  iconNode,
  ...ownMotion,
})
