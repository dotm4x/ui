import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-j/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M13.92 7.52L13.92 13.92C13.92 16.48 12 16.8 11.04 16.48C10.08 16.16 9.76 15.2 9.76 14.56',
    },
  ],
]

/**
 * The letter J in a square.
 */
export const SquareLetterJ = createAnimatedIcon({ name: 'SquareLetterJ', iconNode, ...ownMotion })
