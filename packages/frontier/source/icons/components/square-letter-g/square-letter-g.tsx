import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-g/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M14.88 9.44C13.6 7.2 9.44 7.2 9.44 12C9.44 16.8 13.92 16.8 14.88 14.56L14.88 12.32L12.32 12.32',
    },
  ],
]

/**
 * The letter G in a square.
 */
export const SquareLetterG = createAnimatedIcon({ name: 'SquareLetterG', iconNode, ...ownMotion })
