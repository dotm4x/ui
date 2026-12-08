import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 11, r: 8 }],
  ['path', { d: 'm21 21-4.3-4.3' }],
]

/**
 * Finds content, as in a search field or a lookup action.
 */
export const Search = createAnimatedIcon({ name: 'Search', iconNode, ...ownMotion })
