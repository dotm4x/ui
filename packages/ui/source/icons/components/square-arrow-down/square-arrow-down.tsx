import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 8L12 16' }],
  ['path', { d: 'M9 13l3 3 3 -3' }],
]

/**
 * Goes down, in a square.
 */
export const SquareArrowDown = createAnimatedIcon({
  name: 'SquareArrowDown',
  iconNode,
  ...ownMotion,
})
