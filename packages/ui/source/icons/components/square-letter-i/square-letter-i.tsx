import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-i/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M10.08 7.52L13.92 7.52M12 7.52L12 16.48M10.08 16.48L13.92 16.48' }],
]

/**
 * The letter I in a square.
 */
export const SquareLetterI = createAnimatedIcon({ name: 'SquareLetterI', iconNode, ...ownMotion })
