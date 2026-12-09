import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M16 11h6' }],
]

/**
 * Removes a person.
 */
export const UserMinus = createAnimatedIcon({ name: 'UserMinus', iconNode, ...ownMotion })
