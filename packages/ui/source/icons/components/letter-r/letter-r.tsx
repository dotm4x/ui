import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-r/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.32 19.7L7.32 4.3L12.28 4.3C17.77 4.3 17.77 13.1 12.28 13.1L7.32 13.1M11.72 13.1L16.68 19.7',
    },
  ],
]

/**
 * The letter R.
 */
export const LetterR = createAnimatedIcon({ name: 'LetterR', iconNode, ...ownMotion })
