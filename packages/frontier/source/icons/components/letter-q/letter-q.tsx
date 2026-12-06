import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M12 4.3C19.15 4.3 19.15 19.7 12 19.7C4.85 19.7 4.85 4.3 12 4.3Z M13.1 15.3L17.5 20.25' },
  ],
]

/**
 * The letter Q.
 */
export const LetterQ = createAnimatedIcon({ name: 'LetterQ', iconNode, ...ownMotion })
