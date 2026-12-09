import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.8 10A9 9 0 1 0 14 20.8' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M15 17L21 17' }],
  ['path', { d: 'M18.5 14.5l2.5 2.5 -2.5 2.5' }],
]

/**
 * Moves a time right.
 */
export const ClockArrowRight = createAnimatedIcon({
  name: 'ClockArrowRight',
  iconNode,
  ...ownMotion,
})
