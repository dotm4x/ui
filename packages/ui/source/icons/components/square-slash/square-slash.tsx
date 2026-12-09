import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-slash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 15l6-6' }],
]

/**
 * A slashed box.
 */
export const SquareSlash = createAnimatedIcon({ name: 'SquareSlash', iconNode, ...ownMotion })
