import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-equal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M7 10h10' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * An equal box.
 */
export const SquareEqual = createAnimatedIcon({ name: 'SquareEqual', iconNode, ...ownMotion })
