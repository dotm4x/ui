import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'm6 13 6 6 6-6' }],
]

/**
 * Points down.
 */
export const ArrowDown = createAnimatedIcon({ name: 'ArrowDown', iconNode, ...ownMotion })
