import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 19V5' }],
  ['path', { d: 'm6 11 6-6 6 6' }],
]

/**
 * Points up.
 */
export const ArrowUp = createAnimatedIcon({ name: 'ArrowUp', iconNode, ...ownMotion })
