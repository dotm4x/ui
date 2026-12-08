import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevron-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10 8l4 4-4 4' }],
]

/**
 * A circle with a chevron right.
 */
export const CircleChevronRight = createAnimatedIcon({
  name: 'CircleChevronRight',
  iconNode,
  ...ownMotion,
})
