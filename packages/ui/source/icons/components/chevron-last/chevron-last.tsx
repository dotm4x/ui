import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-last/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 6l6 6-6 6' }],
  ['path', { d: 'M17 5v14' }],
]

/**
 * Goes to the last.
 */
export const ChevronLast = createAnimatedIcon({ name: 'ChevronLast', iconNode, ...ownMotion })
