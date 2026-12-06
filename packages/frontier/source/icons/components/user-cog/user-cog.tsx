import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/user-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['circle', { cx: 18, cy: 11, r: 2 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M18 7.5v1.5M18 13v1.5M14.5 11H16M20 11h1.5' }],
]

/**
 * Settings of a person.
 */
export const UserCog = createAnimatedIcon({ name: 'UserCog', iconNode, ...ownMotion })
