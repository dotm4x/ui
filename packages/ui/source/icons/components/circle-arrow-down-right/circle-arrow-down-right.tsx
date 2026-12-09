import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-down-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 8L16 16' }],
  ['path', { d: 'M11.5 16h4.5v-4.5' }],
]

/**
 * Goes down-right, in a circle.
 */
export const CircleArrowDownRight = createAnimatedIcon({
  name: 'CircleArrowDownRight',
  iconNode,
  ...ownMotion,
})
