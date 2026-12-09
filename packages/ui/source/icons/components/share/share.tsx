import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/share/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2' }],
  ['path', { d: 'M12 15L12 3' }],
  ['path', { d: 'M8 7l4 -4 4 4' }],
]

/**
 * Shares outwards.
 */
export const Share = createAnimatedIcon({ name: 'Share', iconNode, ...ownMotion })
