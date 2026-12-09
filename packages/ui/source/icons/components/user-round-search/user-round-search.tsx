import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['circle', { cx: 17.5, cy: 16.5, r: 2.5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M19.5 18.5L21 20' }],
]

/**
 * Finds a person.
 */
export const UserRoundSearch = createAnimatedIcon({
  name: 'UserRoundSearch',
  iconNode,
  ...ownMotion,
})
