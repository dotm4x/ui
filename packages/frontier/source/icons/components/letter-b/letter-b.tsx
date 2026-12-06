import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-b/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.6 4.3L7.6 19.7M7.6 4.3L13.1 4.3C18.05 4.3 18.05 12 13.1 12L7.6 12M13.1 12C18.6 12 18.6 19.7 13.1 19.7L7.6 19.7',
    },
  ],
]

/**
 * The letter B.
 */
export const LetterB = createAnimatedIcon({ name: 'LetterB', iconNode, ...ownMotion })
