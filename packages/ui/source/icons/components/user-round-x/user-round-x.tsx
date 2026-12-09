import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M15.5 14.5l5.0 5.0' }],
  ['path', { d: 'M20.5 14.5l-5.0 5.0' }],
]

/**
 * A rejected account.
 */
export const UserRoundX = createAnimatedIcon({ name: 'UserRoundX', iconNode, ...ownMotion })
