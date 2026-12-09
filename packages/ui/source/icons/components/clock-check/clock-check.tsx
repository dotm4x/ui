import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.8 10A9 9 0 1 0 14 20.8' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M15 18l2 2 4-4' }],
]

/**
 * A time that was met.
 */
export const ClockCheck = createAnimatedIcon({ name: 'ClockCheck', iconNode, ...ownMotion })
