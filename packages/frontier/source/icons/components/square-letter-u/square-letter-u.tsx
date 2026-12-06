import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.52L9.44 13.28C9.44 17.44 14.56 17.44 14.56 13.28L14.56 7.52' }],
]

/**
 * The letter U in a square.
 */
export const SquareLetterU = createAnimatedIcon({ name: 'SquareLetterU', iconNode, ...ownMotion })
