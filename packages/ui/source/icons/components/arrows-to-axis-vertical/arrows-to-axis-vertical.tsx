import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-to-axis-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M12 3L12 10' }],
  ['path', { d: 'M9 7l3 3 3 -3' }],
  ['path', { d: 'M12 21L12 14' }],
  ['path', { d: 'M9 17l3 -3 3 3' }],
]

/**
 * Arrows to an axis.
 */
export const ArrowsToAxisVertical = createAnimatedIcon({
  name: 'ArrowsToAxisVertical',
  iconNode,
  ...ownMotion,
})
