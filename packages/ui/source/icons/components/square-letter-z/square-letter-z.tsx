import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-z/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.52L14.56 7.52L9.44 16.48L14.56 16.48' }],
]

/**
 * The letter Z in a square.
 */
export const SquareLetterZ = createAnimatedIcon({ name: 'SquareLetterZ', iconNode, ...ownMotion })
