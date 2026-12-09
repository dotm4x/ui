import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/leaf/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 19C3 11 8 4 20 4c0 11-7 17-15 15z' }],
  ['path', { d: 'M4 21c3-6 6-8 11-11' }],
]

/**
 * A leaf.
 */
export const Leaf = createAnimatedIcon({ name: 'Leaf', iconNode, ...ownMotion })
