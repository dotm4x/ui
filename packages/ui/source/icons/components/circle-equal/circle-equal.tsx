import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-equal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M7 10h10' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * An equal circle.
 */
export const CircleEqual = createAnimatedIcon({ name: 'CircleEqual', iconNode, ...ownMotion })
