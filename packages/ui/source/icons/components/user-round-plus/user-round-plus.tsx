import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M18 14.5v5.0' }],
  ['path', { d: 'M15.5 17h5.0' }],
]

/**
 * Adds a person.
 */
export const UserRoundPlus = createAnimatedIcon({ name: 'UserRoundPlus', iconNode, ...ownMotion })
