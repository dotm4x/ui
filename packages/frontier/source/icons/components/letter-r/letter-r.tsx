import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-r/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.6 19.7L7.6 4.3L12.55 4.3C18.05 4.3 18.05 13.1 12.55 13.1L7.6 13.1M12 13.1L16.95 19.7',
    },
  ],
]

/**
 * The letter R.
 */
export const LetterR = createAnimatedIcon({ name: 'LetterR', iconNode, ...ownMotion })
