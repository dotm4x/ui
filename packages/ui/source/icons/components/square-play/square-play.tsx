import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M10 8l6 4-6 4z' }],
]

/**
 * Plays, in a square.
 */
export const SquarePlay = createAnimatedIcon({ name: 'SquarePlay', iconNode, ...ownMotion })
