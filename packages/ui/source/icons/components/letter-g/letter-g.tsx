import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-g/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M16.68 7.6C14.47 3.75 7.32 3.75 7.32 12C7.32 20.25 15.03 20.25 16.68 16.4L16.68 12.55L12.28 12.55',
    },
  ],
]

/**
 * The letter G.
 */
export const LetterG = createAnimatedIcon({ name: 'LetterG', iconNode, ...ownMotion })
