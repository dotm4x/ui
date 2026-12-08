import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-a/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8.8 16.48L12 7.52L15.2 16.48M10.08 13.28L13.92 13.28' }],
]

/**
 * The letter A in a square.
 */
export const SquareLetterA = createAnimatedIcon({ name: 'SquareLetterA', iconNode, ...ownMotion })
