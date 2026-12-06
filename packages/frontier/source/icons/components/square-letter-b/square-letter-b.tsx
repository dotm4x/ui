import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-b/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M9.44 7.52L9.44 16.48M9.44 7.52L12.64 7.52C15.52 7.52 15.52 12 12.64 12L9.44 12M12.64 12C15.84 12 15.84 16.48 12.64 16.48L9.44 16.48',
    },
  ],
]

/**
 * The letter B in a square.
 */
export const SquareLetterB = createAnimatedIcon({ name: 'SquareLetterB', iconNode, ...ownMotion })
