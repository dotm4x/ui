import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-v/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.12 7.52L12 16.48L14.88 7.52' }],
]

/**
 * The letter V in a square.
 */
export const SquareLetterV = createAnimatedIcon({ name: 'SquareLetterV', iconNode, ...ownMotion })
