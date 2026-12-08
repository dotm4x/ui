import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-s/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M16.4 7.05C15.3 3.75 7.6 3.75 7.6 8.15C7.6 12.55 16.4 11.45 16.4 15.85C16.4 20.25 8.7 20.25 7.6 16.95',
    },
  ],
]

/**
 * The letter S.
 */
export const LetterS = createAnimatedIcon({ name: 'LetterS', iconNode, ...ownMotion })
