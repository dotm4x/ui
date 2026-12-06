import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-g/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M16.95 7.6C14.75 3.75 7.6 3.75 7.6 12C7.6 20.25 15.3 20.25 16.95 16.4L16.95 12.55L12.55 12.55',
    },
  ],
]

/**
 * The letter G.
 */
export const LetterG = createAnimatedIcon({ name: 'LetterG', iconNode, ...ownMotion })
