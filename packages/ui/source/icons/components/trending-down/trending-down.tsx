import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trending-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7l6 6 4-4 8 8' }],
  ['path', { d: 'M15 17h6v-6' }],
]

/**
 * Going down.
 */
export const TrendingDown = createAnimatedIcon({ name: 'TrendingDown', iconNode, ...ownMotion })
