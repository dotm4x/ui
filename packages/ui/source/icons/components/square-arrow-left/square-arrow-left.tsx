import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M16 12L8 12' }],
  ['path', { d: 'M11 9l-3 3 3 3' }],
]

/**
 * Goes left, in a square.
 */
export const SquareArrowLeft = createAnimatedIcon({
  name: 'SquareArrowLeft',
  iconNode,
  ...ownMotion,
})
