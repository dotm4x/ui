import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 8L16 16' }],
  ['path', { d: 'M11.5 16h4.5v-4.5' }],
]

/**
 * Goes down-right, in a square.
 */
export const SquareArrowDownRight = createAnimatedIcon({
  name: 'SquareArrowDownRight',
  iconNode,
  ...ownMotion,
})
