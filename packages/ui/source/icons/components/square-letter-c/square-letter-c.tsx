import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M14.88 9.44C13.6 7.2 9.12 7.2 9.12 12C9.12 16.8 13.6 16.8 14.88 14.56' }],
]

/**
 * The letter C in a square.
 */
export const SquareLetterC = createAnimatedIcon({ name: 'SquareLetterC', iconNode, ...ownMotion })
