import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-down-dash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 17l7-8h-4V4H9v5H5z' }],
  ['path', { d: 'M9 20h6' }],
]

/**
 * A big arrow going down, from a line.
 */
export const ArrowBigDownDash = createAnimatedIcon({
  name: 'ArrowBigDownDash',
  iconNode,
  ...ownMotion,
})
