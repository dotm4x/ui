import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M12 7.52C16.16 7.52 16.16 16.48 12 16.48C7.84 16.48 7.84 7.52 12 7.52Z M12.64 13.92L15.2 16.8',
    },
  ],
]

/**
 * The letter Q in a square.
 */
export const SquareLetterQ = createAnimatedIcon({ name: 'SquareLetterQ', iconNode, ...ownMotion })
