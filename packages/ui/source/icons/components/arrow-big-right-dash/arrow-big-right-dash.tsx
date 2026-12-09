import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-right-dash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12l-8-7v4H7v6h6v4z' }],
  ['path', { d: 'M3 8v8' }],
]

/**
 * A big arrow going right, from a line.
 */
export const ArrowBigRightDash = createAnimatedIcon({
  name: 'ArrowBigRightDash',
  iconNode,
  ...ownMotion,
})
