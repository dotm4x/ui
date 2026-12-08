import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/refresh-cw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11a8 8 0 0 0-14-4.5L4 9' }],
  ['path', { d: 'M4 4v5h5' }],
  ['path', { d: 'M4 13a8 8 0 0 0 14 4.5L20 15' }],
  ['path', { d: 'M20 20v-5h-5' }],
]

/**
 * Loads again.
 */
export const RefreshCw = createAnimatedIcon({ name: 'RefreshCw', iconNode, ...ownMotion })
