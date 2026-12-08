import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-from-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 18L12 3' }],
  ['path', { d: 'M8 7l4 -4 4 4' }],
  ['path', { d: 'M4 21h16' }],
]

/**
 * Leaves up from a line.
 */
export const ArrowUpFromLine = createAnimatedIcon({
  name: 'ArrowUpFromLine',
  iconNode,
  ...ownMotion,
})
