import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-ordered/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 6h10' }],
  ['path', { d: 'M10 12h10' }],
  ['path', { d: 'M10 18h10' }],
  ['path', { d: 'M4 5l1.500-1v5' }],
  ['path', { d: 'M3.500 14.500a1.500 1.500 0 0 1 3 0c0 1-3 2.500-3 4.500h3' }],
]

/**
 * A numbered list.
 */
export const ListOrdered = createAnimatedIcon({ name: 'ListOrdered', iconNode, ...ownMotion })
