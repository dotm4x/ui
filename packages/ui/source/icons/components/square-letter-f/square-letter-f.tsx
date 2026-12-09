import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-f/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M14.56 7.52L9.44 7.52L9.44 16.48M9.44 12L13.28 12' }],
]

/**
 * The letter F in a square.
 */
export const SquareLetterF = createAnimatedIcon({ name: 'SquareLetterF', iconNode, ...ownMotion })
