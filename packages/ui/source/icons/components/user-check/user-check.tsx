import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M15.5 11l1.875 1.875 3.75 -3.75' }],
]

/**
 * A person who is confirmed.
 */
export const UserCheck = createAnimatedIcon({ name: 'UserCheck', iconNode, ...ownMotion })
