import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M17 11V9.5a2 2 0 0 1 4 0V11' }],
  ['rect', { x: 16, y: 11, width: 6, height: 5, rx: 1 }],
]

/**
 * A locked account.
 */
export const UserLock = createAnimatedIcon({ name: 'UserLock', iconNode, ...ownMotion })
