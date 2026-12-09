import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-j/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M14.08 7.47L14.08 13.87C14.08 16.43 12.16 16.75 11.2 16.43C10.24 16.11 9.92 15.15 9.92 14.51',
    },
  ],
]

/**
 * The letter J in a square.
 */
export const SquareLetterJ = createAnimatedIcon({ name: 'SquareLetterJ', iconNode, ...ownMotion })
