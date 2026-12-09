import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-filter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M7 12h10' }],
  ['path', { d: 'M10 18h4' }],
]

/**
 * Filters a list.
 */
export const ListFilter = createAnimatedIcon({ name: 'ListFilter', iconNode, ...ownMotion })
