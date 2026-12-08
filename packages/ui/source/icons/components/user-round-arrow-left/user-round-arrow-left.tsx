import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/user-round-arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 8, r: 5 }],
  ['path', { d: 'M2 21a8 8 0 0 1 13-6' }],
  ['path', { d: 'M21 17L15 17' }],
  ['path', { d: 'M18 14l-3 3 3 3' }],
]

/**
 * A person going back.
 */
export const UserRoundArrowLeft = createAnimatedIcon({
  name: 'UserRoundArrowLeft',
  iconNode,
  ...ownMotion,
})
