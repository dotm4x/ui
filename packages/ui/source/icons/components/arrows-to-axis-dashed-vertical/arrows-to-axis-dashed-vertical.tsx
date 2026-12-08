import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-to-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h2M8 12h2M14 12h2M19 12h2' }],
  ['path', { d: 'M12 3L12 10' }],
  ['path', { d: 'M9 7l3 3 3 -3' }],
  ['path', { d: 'M12 21L12 14' }],
  ['path', { d: 'M9 17l3 -3 3 3' }],
]

/**
 * Arrows to an axis.
 */
export const ArrowsToAxisDashedVertical = createAnimatedIcon({
  name: 'ArrowsToAxisDashedVertical',
  iconNode,
  ...ownMotion,
})
