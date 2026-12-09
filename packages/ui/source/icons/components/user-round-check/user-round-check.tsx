import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M15.4 17l2.25 2.25 4.5 -4.5' }],
]

/**
 * A confirmed account.
 */
export const UserRoundCheck = createAnimatedIcon({ name: 'UserRoundCheck', iconNode, ...ownMotion })
