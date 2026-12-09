import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V7l-8-4-8 4v10l8 4' }],
  ['path', { d: 'M4 7l8 4 8-4' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M19 19l2 2' }],
  ['circle', { cx: 17, cy: 17, r: 2.5 }],
]

/**
 * Finds a package.
 */
export const PackageSearch = createAnimatedIcon({ name: 'PackageSearch', iconNode, ...ownMotion })
