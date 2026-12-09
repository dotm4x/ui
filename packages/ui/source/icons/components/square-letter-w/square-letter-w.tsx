import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-w/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8.8 7.52L10.4 16.48L12 10.72L13.6 16.48L15.2 7.52' }],
]

/**
 * The letter W in a square.
 */
export const SquareLetterW = createAnimatedIcon({ name: 'SquareLetterW', iconNode, ...ownMotion })
