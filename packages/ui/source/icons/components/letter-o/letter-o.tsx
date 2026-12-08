import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-o/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4.3C19.15 4.3 19.15 19.7 12 19.7C4.85 19.7 4.85 4.3 12 4.3Z' }],
]

/**
 * The letter O.
 */
export const LetterO = createAnimatedIcon({ name: 'LetterO', iconNode, ...ownMotion })
