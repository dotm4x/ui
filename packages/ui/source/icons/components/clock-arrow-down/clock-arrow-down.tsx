import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.8 10A9 9 0 1 0 14 20.8' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M18 15L18 21' }],
  ['path', { d: 'M15.5 18.5l2.5 2.5 2.5 -2.5' }],
]

/**
 * Moves a time down.
 */
export const ClockArrowDown = createAnimatedIcon({ name: 'ClockArrowDown', iconNode, ...ownMotion })
