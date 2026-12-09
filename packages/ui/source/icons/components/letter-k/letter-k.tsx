import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-k/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.32 4.3L7.32 19.7M16.12 4.3L7.32 13.1M10.07 10.9L16.68 19.7' }],
]

/**
 * The letter K.
 */
export const LetterK = createAnimatedIcon({ name: 'LetterK', iconNode, ...ownMotion })
