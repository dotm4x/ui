import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevron-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 14l4-4 4 4' }],
]

/**
 * A square with a chevron up.
 */
export const SquareChevronUp = createAnimatedIcon({
  name: 'SquareChevronUp',
  iconNode,
  ...ownMotion,
})
