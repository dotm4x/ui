import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 4.3L7.6 14.2C7.6 21.35 16.4 21.35 16.4 14.2L16.4 4.3' }],
]

/**
 * The letter U.
 */
export const LetterU = createAnimatedIcon({ name: 'LetterU', iconNode, ...ownMotion })
