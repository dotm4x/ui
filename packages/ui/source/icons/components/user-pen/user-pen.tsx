import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 8, r: 4 }],
  ['path', { d: 'M2 20a7 7 0 0 1 10-6' }],
  ['path', { d: 'M14 20l.5-2.5 5-5a1.4 1.4 0 0 1 2 2l-5 5z' }],
]

/**
 * Edits a person.
 */
export const UserPen = createAnimatedIcon({ name: 'UserPen', iconNode, ...ownMotion })
