import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-down-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M16 8L8 16' }],
  ['path', { d: 'M12.5 16h-4.5v-4.5' }],
]

/**
 * Goes down-left, in a circle.
 */
export const CircleArrowDownLeft = createAnimatedIcon({
  name: 'CircleArrowDownLeft',
  iconNode,
  ...ownMotion,
})
