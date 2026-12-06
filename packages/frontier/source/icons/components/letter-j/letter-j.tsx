import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-j/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M15.3 4.3L15.3 15.3C15.3 19.7 12 20.25 10.35 19.7C8.7 19.15 8.15 17.5 8.15 16.4' },
  ],
]

/**
 * The letter J.
 */
export const LetterJ = createAnimatedIcon({ name: 'LetterJ', iconNode, ...ownMotion })
