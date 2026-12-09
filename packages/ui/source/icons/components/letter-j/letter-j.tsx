import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-j/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M15.57 4.21L15.57 15.21C15.57 19.61 12.27 20.16 10.62 19.61C8.97 19.06 8.42 17.41 8.42 16.31',
    },
  ],
]

/**
 * The letter J.
 */
export const LetterJ = createAnimatedIcon({ name: 'LetterJ', iconNode, ...ownMotion })
