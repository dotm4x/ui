import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevron-first/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 6l-6 6 6 6' }],
  ['path', { d: 'M7 5v14' }],
]

/**
 * Goes to the first.
 */
export const ChevronFirst = createAnimatedIcon({ name: 'ChevronFirst', iconNode, ...ownMotion })
