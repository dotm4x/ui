import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.8 10A9 9 0 1 0 14 20.8' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M18 15v6' }],
  ['path', { d: 'M15 18h6' }],
]

/**
 * Adds a time.
 */
export const ClockPlus = createAnimatedIcon({ name: 'ClockPlus', iconNode, ...ownMotion })
