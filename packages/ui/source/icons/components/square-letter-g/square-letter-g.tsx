import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-g/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M14.72 9.44C13.44 7.2 9.28 7.2 9.28 12C9.28 16.8 13.76 16.8 14.72 14.56L14.72 12.32L12.16 12.32',
    },
  ],
]

/**
 * The letter G in a square.
 */
export const SquareLetterG = createAnimatedIcon({ name: 'SquareLetterG', iconNode, ...ownMotion })
