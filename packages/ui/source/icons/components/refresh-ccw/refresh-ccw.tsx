import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/refresh-ccw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 11a8 8 0 0 1 14-4.5L20 9' }],
  ['path', { d: 'M20 4v5h-5' }],
  ['path', { d: 'M20 13a8 8 0 0 1-14 4.5L4 15' }],
  ['path', { d: 'M4 20v-5h5' }],
]

/**
 * Refreshes the other way.
 */
export const RefreshCcw = createAnimatedIcon({ name: 'RefreshCcw', iconNode, ...ownMotion })
