import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevron-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M14 8l-4 4 4 4' }],
]

/**
 * A square with a chevron left.
 */
export const SquareChevronLeft = createAnimatedIcon({
  name: 'SquareChevronLeft',
  iconNode,
  ...ownMotion,
})
