import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-from-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 17L12 3' }],
  ['path', { d: 'M8 7l4 -4 4 4' }],
  ['path', { d: 'M12 21h.01' }],
]

/**
 * Leaves a point upward.
 */
export const ArrowUpFromDot = createAnimatedIcon({ name: 'ArrowUpFromDot', iconNode, ...ownMotion })
