import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 8L12 16' }],
  ['path', { d: 'M8.5 12.5l3.5 3.5 3.5 -3.5' }],
]

/**
 * Goes down.
 */
export const CircleArrowDown = createAnimatedIcon({
  name: 'CircleArrowDown',
  iconNode,
  ...ownMotion,
})
