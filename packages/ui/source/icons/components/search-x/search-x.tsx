import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/search-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 11, r: 7 }],
  ['path', { d: 'm20 20-3.5-3.5' }],
  ['path', { d: 'm9 9 4 4' }],
  ['path', { d: 'm13 9-4 4' }],
]

/**
 * Shows that a search found nothing.
 */
export const SearchX = createAnimatedIcon({ name: 'SearchX', iconNode, ...ownMotion })
