import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/filter-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 4H3l7 8.5V20l4-2v-3' }],
  ['path', { d: 'M15.5 5.5l5.0 5.0' }],
  ['path', { d: 'M20.5 5.5l-5.0 5.0' }],
]

/**
 * Clears a filter.
 */
export const FilterX = createAnimatedIcon({ name: 'FilterX', iconNode, ...ownMotion })
