import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-left-dash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12l8-7v4h6v6h-6v4z' }],
  ['path', { d: 'M21 8v8' }],
]

/**
 * A big arrow going left, from a line.
 */
export const ArrowBigLeftDash = createAnimatedIcon({
  name: 'ArrowBigLeftDash',
  iconNode,
  ...ownMotion,
})
