import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 11, r: 7 }],
  ['path', { d: 'M21 21l-4.3-4.3' }],
  ['path', { d: 'M7.8 11l2.0 2.0 4.0 -4.0' }],
]

/**
 * A search that found it.
 */
export const SearchCheck = createAnimatedIcon({ name: 'SearchCheck', iconNode, ...ownMotion })
