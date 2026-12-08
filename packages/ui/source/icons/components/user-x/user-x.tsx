import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M16.5 8.5l5.0 5.0' }],
  ['path', { d: 'M21.5 8.5l-5.0 5.0' }],
]

/**
 * Rejects a person.
 */
export const UserX = createAnimatedIcon({ name: 'UserX', iconNode, ...ownMotion })
