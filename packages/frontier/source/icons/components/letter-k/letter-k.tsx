import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-k/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 4.3L7.6 19.7M16.4 4.3L7.6 13.1M10.35 10.9L16.95 19.7' }],
]

/**
 * The letter K.
 */
export const LetterK = createAnimatedIcon({ name: 'LetterK', iconNode, ...ownMotion })
