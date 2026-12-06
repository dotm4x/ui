import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 4.3L7.6 19.7M7.6 4.3L11.45 4.3C19.7 4.3 19.7 19.7 11.45 19.7L7.6 19.7' }],
]

/**
 * The letter D.
 */
export const LetterD = createAnimatedIcon({ name: 'LetterD', iconNode, ...ownMotion })
