import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tree-deciduous/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21v-7' }],
  ['path', { d: 'M7 14a5 5 0 0 1-1-9.5A5 5 0 0 1 12 3a5 5 0 0 1 6 1.5A5 5 0 0 1 17 14z' }],
]

/**
 * A leafy tree.
 */
export const TreeDeciduous = createAnimatedIcon({ name: 'TreeDeciduous', iconNode, ...ownMotion })
