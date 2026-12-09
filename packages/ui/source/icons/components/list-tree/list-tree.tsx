import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-tree/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 6h13' }],
  ['path', { d: 'M12 12h9' }],
  ['path', { d: 'M12 18h9' }],
  ['path', { d: 'M3 6h.01' }],
  ['path', { d: 'M3 6v12h5' }],
  ['path', { d: 'M3 12h5' }],
]

/**
 * A tree list.
 */
export const ListTree = createAnimatedIcon({ name: 'ListTree', iconNode, ...ownMotion })
