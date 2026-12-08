import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16.95 7.6C14.75 3.75 7.05 3.75 7.05 12C7.05 20.25 14.75 20.25 16.95 16.4' }],
]

/**
 * The letter C.
 */
export const LetterC = createAnimatedIcon({ name: 'LetterC', iconNode, ...ownMotion })
