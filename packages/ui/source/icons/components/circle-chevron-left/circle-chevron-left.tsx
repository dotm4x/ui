import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevron-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M14 8l-4 4 4 4' }],
]

/**
 * A circle with a chevron left.
 */
export const CircleChevronLeft = createAnimatedIcon({
  name: 'CircleChevronLeft',
  iconNode,
  ...ownMotion,
})
