import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-k/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.52L9.44 16.48M14.56 7.52L9.44 12.64M11.04 11.36L14.88 16.48' }],
]

/**
 * The letter K in a square.
 */
export const SquareLetterK = createAnimatedIcon({ name: 'SquareLetterK', iconNode, ...ownMotion })
