import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 12L16 12' }],
  ['path', { d: 'M12.5 8.5l3.5 3.5 -3.5 3.5' }],
]

/**
 * Goes right.
 */
export const CircleArrowRight = createAnimatedIcon({
  name: 'CircleArrowRight',
  iconNode,
  ...ownMotion,
})
