import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-arrow-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M16 8L8 16' }],
  ['path', { d: 'M12.5 16h-4.5v-4.5' }],
]

/**
 * Goes down-left, in a square.
 */
export const SquareArrowDownLeft = createAnimatedIcon({
  name: 'SquareArrowDownLeft',
  iconNode,
  ...ownMotion,
})
