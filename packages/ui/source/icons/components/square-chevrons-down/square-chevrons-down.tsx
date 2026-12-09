import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevrons-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 8l4 4 4-4' }],
  ['path', { d: 'M8 12.5l4 4 4-4' }],
]

/**
 * Two chevrons down, in a square.
 */
export const SquareChevronsDown = createAnimatedIcon({
  name: 'SquareChevronsDown',
  iconNode,
  ...ownMotion,
})
