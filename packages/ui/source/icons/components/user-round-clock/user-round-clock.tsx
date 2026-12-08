import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['circle', { cx: 18, cy: 17, r: 3.5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M18 15.5V17l1 1' }],
]

/**
 * A person on a schedule.
 */
export const UserRoundClock = createAnimatedIcon({ name: 'UserRoundClock', iconNode, ...ownMotion })
