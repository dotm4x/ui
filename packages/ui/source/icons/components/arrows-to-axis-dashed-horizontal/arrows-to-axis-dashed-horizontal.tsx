import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-to-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M3 12L10 12' }],
  ['path', { d: 'M7 9l3 3 -3 3' }],
  ['path', { d: 'M21 12L14 12' }],
  ['path', { d: 'M17 9l-3 3 3 3' }],
]

/**
 * Arrows to an axis.
 */
export const ArrowsToAxisDashedHorizontal = createAnimatedIcon({
  name: 'ArrowsToAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})
