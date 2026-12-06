import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17.5 7.6C15.3 3.75 7.6 3.75 7.6 12C7.6 20.25 15.3 20.25 17.5 16.4' }],
]

/**
 * The letter C.
 */
export const LetterC = createAnimatedIcon({ name: 'LetterC', iconNode, ...ownMotion })
