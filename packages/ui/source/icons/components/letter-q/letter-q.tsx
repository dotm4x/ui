import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M11.93 4.02C19.08 4.02 19.08 19.43 11.93 19.43C4.78 19.43 4.78 4.02 11.93 4.02Z M13.03 15.02L17.43 19.98',
    },
  ],
]

/**
 * The letter Q.
 */
export const LetterQ = createAnimatedIcon({ name: 'LetterQ', iconNode, ...ownMotion })
