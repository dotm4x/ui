import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-up-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M16 16L8 8' }],
  ['path', { d: 'M12.5 8h-4.5v4.5' }],
]

/**
 * Goes up-left, in a circle.
 */
export const CircleArrowUpLeft = createAnimatedIcon({
  name: 'CircleArrowUpLeft',
  iconNode,
  ...ownMotion,
})
