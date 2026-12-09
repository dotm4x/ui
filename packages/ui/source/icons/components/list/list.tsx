import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 6h11' }],
  ['path', { d: 'M9 12h11' }],
  ['path', { d: 'M9 18h11' }],
  ['path', { d: 'M4.500 6h.01' }],
  ['path', { d: 'M4.500 12h.01' }],
  ['path', { d: 'M4.500 18h.01' }],
]

/**
 * A bulleted list.
 */
export const List = createAnimatedIcon({ name: 'List', iconNode, ...ownMotion })
