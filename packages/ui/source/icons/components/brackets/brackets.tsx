import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brackets/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3H5v18h4' }],
  ['path', { d: 'M15 3h4v18h-4' }],
]

/**
 * Brackets.
 */
export const Brackets = createAnimatedIcon({ name: 'Brackets', iconNode, ...ownMotion })
