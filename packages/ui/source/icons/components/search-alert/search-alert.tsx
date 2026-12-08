import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 11, r: 7 }],
  ['path', { d: 'M21 21l-4.3-4.3' }],
  ['path', { d: 'M11 8v3.5' }],
  ['path', { d: 'M11 14h.01' }],
]

/**
 * A search problem.
 */
export const SearchAlert = createAnimatedIcon({ name: 'SearchAlert', iconNode, ...ownMotion })
