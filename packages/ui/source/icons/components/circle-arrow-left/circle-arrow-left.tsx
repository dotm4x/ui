import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M16 12L8 12' }],
  ['path', { d: 'M11.5 8.5l-3.5 3.5 3.5 3.5' }],
]

/**
 * Goes left.
 */
export const CircleArrowLeft = createAnimatedIcon({
  name: 'CircleArrowLeft',
  iconNode,
  ...ownMotion,
})
