import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 8, r: 4 }],
  ['circle', { cx: 18, cy: 11, r: 2 }],
  ['path', { d: 'M2 20a7 7 0 0 1 13-3' }],
  ['path', { d: 'M18 9v-1.8M18 13v1.8M16 11h-1.8M20 11h1.8' }],
]

/**
 * Settings of a person.
 */
export const UserCog = createAnimatedIcon({ name: 'UserCog', iconNode, ...ownMotion })
