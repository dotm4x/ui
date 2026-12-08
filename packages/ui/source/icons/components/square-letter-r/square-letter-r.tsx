import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-r/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M9.28 16.48L9.28 7.52L12.16 7.52C15.36 7.52 15.36 12.64 12.16 12.64L9.28 12.64M11.84 12.64L14.72 16.48',
    },
  ],
]

/**
 * The letter R in a square.
 */
export const SquareLetterR = createAnimatedIcon({ name: 'SquareLetterR', iconNode, ...ownMotion })
