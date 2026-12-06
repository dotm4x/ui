import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M15.2 9.44C13.92 7.2 9.44 7.2 9.44 12C9.44 16.8 13.92 16.8 15.2 14.56' }],
]

/**
 * The letter C in a square.
 */
export const SquareLetterC = createAnimatedIcon({ name: 'SquareLetterC', iconNode, ...ownMotion })
