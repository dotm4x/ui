import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V7l-8-4-8 4v10l8 4' }],
  ['path', { d: 'M4 7l8 4 8-4' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M18 15.5v5.0' }],
  ['path', { d: 'M15.5 18h5.0' }],
]

/**
 * Adds a package.
 */
export const PackagePlus = createAnimatedIcon({ name: 'PackagePlus', iconNode, ...ownMotion })
