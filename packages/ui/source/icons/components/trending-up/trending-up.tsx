import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trending-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17l6-6 4 4 8-8' }],
  ['path', { d: 'M15 7h6v6' }],
]

/**
 * Going up.
 */
export const TrendingUp = createAnimatedIcon({ name: 'TrendingUp', iconNode, ...ownMotion })
