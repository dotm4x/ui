import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V7l-8-4-8 4v10l8 4' }],
  ['path', { d: 'M4 7l8 4 8-4' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M15.5 15.5l5.0 5.0' }],
  ['path', { d: 'M20.5 15.5l-5.0 5.0' }],
]

/**
 * A package that failed.
 */
export const PackageX = createAnimatedIcon({ name: 'PackageX', iconNode, ...ownMotion })
