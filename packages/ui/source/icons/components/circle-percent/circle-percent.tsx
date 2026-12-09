import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-percent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M15 9l-6 6' }],
  ['path', { d: 'M9.5 9.5h.01' }],
  ['path', { d: 'M14.5 14.5h.01' }],
]

/**
 * A discount.
 */
export const CirclePercent = createAnimatedIcon({ name: 'CirclePercent', iconNode, ...ownMotion })
