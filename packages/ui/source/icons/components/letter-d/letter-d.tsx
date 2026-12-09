import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M6.98 4.3L6.98 19.7M6.98 4.3L10.83 4.3C19.08 4.3 19.08 19.7 10.83 19.7L6.98 19.7' },
  ],
]

/**
 * The letter D.
 */
export const LetterD = createAnimatedIcon({ name: 'LetterD', iconNode, ...ownMotion })
