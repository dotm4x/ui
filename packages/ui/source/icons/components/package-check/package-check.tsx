import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V8l-2-4H6L4 8v11a1 1 0 0 0 1 1h6' }],
  ['path', { d: 'M4 8h16' }],
  ['path', { d: 'M12 4v4' }],
  ['path', { d: 'm14 17 2 2 5-5' }],
]

/**
 * Represents a parcel that was delivered or verified.
 */
export const PackageCheck = createAnimatedIcon({ name: 'PackageCheck', iconNode, ...ownMotion })
