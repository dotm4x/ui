import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-letter-s/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  [
    'path',
    {
      d: 'M14.56 9.12C13.92 7.2 9.44 7.2 9.44 9.76C9.44 12.32 14.56 11.68 14.56 14.24C14.56 16.8 10.08 16.8 9.44 14.88',
    },
  ],
]

/**
 * The letter S in a square.
 */
export const SquareLetterS = createAnimatedIcon({ name: 'SquareLetterS', iconNode, ...ownMotion })
