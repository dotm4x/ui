import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevron-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 10l4 4 4-4' }],
]

/**
 * A circle with a chevron down.
 */
export const CircleChevronDown = createAnimatedIcon({
  name: 'CircleChevronDown',
  iconNode,
  ...ownMotion,
})
