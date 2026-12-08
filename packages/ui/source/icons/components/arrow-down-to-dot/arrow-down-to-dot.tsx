import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-to-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L12 17' }],
  ['path', { d: 'M8 13l4 4 4 -4' }],
  ['path', { d: 'M12 21h.01' }],
]

/**
 * Goes down to a point.
 */
export const ArrowDownToDot = createAnimatedIcon({ name: 'ArrowDownToDot', iconNode, ...ownMotion })
