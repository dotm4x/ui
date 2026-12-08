import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-l/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.52L9.44 16.48L14.56 16.48' }],
]

/**
 * The letter L in a square.
 */
export const SquareLetterL = createAnimatedIcon({ name: 'SquareLetterL', iconNode, ...ownMotion })
