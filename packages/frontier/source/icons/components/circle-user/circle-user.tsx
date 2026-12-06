import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 10, r: 3 }],
  ['path', { d: 'M6.5 19a6 6 0 0 1 11 0' }],
]

/**
 * A person in a circle.
 */
export const CircleUser = createAnimatedIcon({ name: 'CircleUser', iconNode, ...ownMotion })
