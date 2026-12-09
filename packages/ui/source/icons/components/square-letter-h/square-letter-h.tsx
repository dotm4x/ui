import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-h/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.52L9.44 16.48M14.56 7.52L14.56 16.48M9.44 12L14.56 12' }],
]

/**
 * The letter H in a square.
 */
export const SquareLetterH = createAnimatedIcon({ name: 'SquareLetterH', iconNode, ...ownMotion })
