import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/subscript/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 5l9 12' }],
  ['path', { d: 'M13 5L4 17' }],
  ['path', { d: 'M17 15a2 2 0 0 1 4 0c0 2-4 3-4 6h4' }],
]

/**
 * Subscript.
 */
export const Subscript = createAnimatedIcon({ name: 'Subscript', iconNode, ...ownMotion })
