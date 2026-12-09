import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/glass-water/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h10l-1.5 17a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M7.5 9h9' }],
]

/**
 * A glass of water.
 */
export const GlassWater = createAnimatedIcon({ name: 'GlassWater', iconNode, ...ownMotion })
