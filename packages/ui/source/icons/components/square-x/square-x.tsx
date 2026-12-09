import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 9l6 6' }],
  ['path', { d: 'M15 9l-6 6' }],
]

/**
 * A rejected box.
 */
export const SquareX = createAnimatedIcon({ name: 'SquareX', iconNode, ...ownMotion })
