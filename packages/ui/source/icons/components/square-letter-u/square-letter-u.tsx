import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.44 7.56L9.44 13.32C9.44 17.48 14.56 17.48 14.56 13.32L14.56 7.56' }],
]

/**
 * The letter U in a square.
 */
export const SquareLetterU = createAnimatedIcon({ name: 'SquareLetterU', iconNode, ...ownMotion })
