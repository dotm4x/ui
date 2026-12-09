import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-right-from-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 12L21 12' }],
  ['path', { d: 'M17 8l4 4 -4 4' }],
  ['path', { d: 'M3 4v16' }],
]

/**
 * Leaves a line to the right.
 */
export const ArrowRightFromLine = createAnimatedIcon({
  name: 'ArrowRightFromLine',
  iconNode,
  ...ownMotion,
})
