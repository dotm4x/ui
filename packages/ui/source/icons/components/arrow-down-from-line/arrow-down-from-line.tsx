import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-from-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 6L12 21' }],
  ['path', { d: 'M8 17l4 4 4 -4' }],
  ['path', { d: 'M4 3h16' }],
]

/**
 * Leaves down from a line.
 */
export const ArrowDownFromLine = createAnimatedIcon({
  name: 'ArrowDownFromLine',
  iconNode,
  ...ownMotion,
})
