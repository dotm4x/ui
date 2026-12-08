import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-power/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 7v5' }],
  ['path', { d: 'M15.5 9a5 5 0 1 1-7 0' }],
]

/**
 * Power, in a circle.
 */
export const CirclePower = createAnimatedIcon({ name: 'CirclePower', iconNode, ...ownMotion })
