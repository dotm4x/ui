import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 16L16 8' }],
  ['path', { d: 'M11.5 8h4.5v4.5' }],
]

/**
 * Goes up-right, in a circle.
 */
export const CircleArrowUpRight = createAnimatedIcon({
  name: 'CircleArrowUpRight',
  iconNode,
  ...ownMotion,
})
