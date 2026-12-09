import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/equal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 9h14' }],
  ['path', { d: 'M5 15h14' }],
]

/**
 * Equals.
 */
export const Equal = createAnimatedIcon({ name: 'Equal', iconNode, ...ownMotion })
