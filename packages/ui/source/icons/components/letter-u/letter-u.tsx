import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.6 4.37L7.6 14.27C7.6 21.42 16.4 21.42 16.4 14.27L16.4 4.37' }],
]

/**
 * The letter U.
 */
export const LetterU = createAnimatedIcon({ name: 'LetterU', iconNode, ...ownMotion })
