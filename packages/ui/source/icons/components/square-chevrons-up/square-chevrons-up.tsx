import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-chevrons-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 11.5l4-4 4 4' }],
  ['path', { d: 'M8 16l4-4 4 4' }],
]

/**
 * Two chevrons up, in a square.
 */
export const SquareChevronsUp = createAnimatedIcon({
  name: 'SquareChevronsUp',
  iconNode,
  ...ownMotion,
})
