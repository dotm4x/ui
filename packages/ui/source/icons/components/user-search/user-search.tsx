import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 4 }],
  ['circle', { cx: 18, cy: 11, r: 2.5 }],
  ['path', { d: 'M3 20a7 7 0 0 1 14 0' }],
  ['path', { d: 'M20 13l2 2' }],
]

/**
 * Looks for a person.
 */
export const UserSearch = createAnimatedIcon({ name: 'UserSearch', iconNode, ...ownMotion })
