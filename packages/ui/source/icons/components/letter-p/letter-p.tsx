import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-p/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.46 19.7L7.46 4.3L12.41 4.3C17.91 4.3 17.91 13.1 12.41 13.1L7.46 13.1' }],
]

/**
 * The letter P.
 */
export const LetterP = createAnimatedIcon({ name: 'LetterP', iconNode, ...ownMotion })
