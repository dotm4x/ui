import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/users/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M16 4.5a4 4 0 0 1 0 7' }],
  ['path', { d: 'M18 14a7 7 0 0 1 3 6' }],
]

/**
 * A group of people.
 */
export const Users = createAnimatedIcon({ name: 'Users', iconNode, ...ownMotion })
