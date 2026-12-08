import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 10v8l8 3 8-3v-8' }],
  ['path', { d: 'M12 13v8' }],
  ['path', { d: 'M4 10l8 3 8-3-8-3z' }],
  ['path', { d: 'M4 10L2 6l8-3 2 4' }],
  ['path', { d: 'M20 10l2-4-8-3-2 4' }],
]

/**
 * An opened package.
 */
export const PackageOpen = createAnimatedIcon({ name: 'PackageOpen', iconNode, ...ownMotion })
