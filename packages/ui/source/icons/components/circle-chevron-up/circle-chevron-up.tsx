import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevron-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 14l4-4 4 4' }],
]

/**
 * A circle with a chevron up.
 */
export const CircleChevronUp = createAnimatedIcon({
  name: 'CircleChevronUp',
  iconNode,
  ...ownMotion,
})
