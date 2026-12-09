import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
]

/**
 * A point of focus.
 */
export const CircleDot = createAnimatedIcon({ name: 'CircleDot', iconNode, ...ownMotion })
