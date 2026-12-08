import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 12h14' }],
  ['path', { d: 'm13 6 6 6-6 6' }],
]

/**
 * Points forward or to the next destination.
 */
export const ArrowRight = createAnimatedIcon({ name: 'ArrowRight', iconNode, ...ownMotion })
