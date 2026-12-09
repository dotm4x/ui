import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M11.96 7.36C16.12 7.36 16.12 16.32 11.96 16.32C7.8 16.32 7.8 7.36 11.96 7.36Z M12.6 13.76L15.16 16.64',
    },
  ],
]

/**
 * The letter Q in a square.
 */
export const SquareLetterQ = createAnimatedIcon({ name: 'SquareLetterQ', iconNode, ...ownMotion })
