import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M9.08 7.52L9.08 16.48M9.08 7.52L11.32 7.52C16.12 7.52 16.12 16.48 11.32 16.48L9.08 16.48',
    },
  ],
]

/**
 * The letter D in a square.
 */
export const SquareLetterD = createAnimatedIcon({ name: 'SquareLetterD', iconNode, ...ownMotion })
