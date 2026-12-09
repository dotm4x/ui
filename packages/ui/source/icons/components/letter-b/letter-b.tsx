import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-b/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.19 4.3L7.19 19.7M7.19 4.3L12.69 4.3C17.64 4.3 17.64 12 12.69 12L7.19 12M12.69 12C18.19 12 18.19 19.7 12.69 19.7L7.19 19.7',
    },
  ],
]

/**
 * The letter B.
 */
export const LetterB = createAnimatedIcon({ name: 'LetterB', iconNode, ...ownMotion })
