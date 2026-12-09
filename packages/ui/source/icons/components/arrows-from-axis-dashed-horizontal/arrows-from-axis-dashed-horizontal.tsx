import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-from-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M10 12L3 12' }],
  ['path', { d: 'M6 9l-3 3 3 3' }],
  ['path', { d: 'M14 12L21 12' }],
  ['path', { d: 'M18 9l3 3 -3 3' }],
]

/**
 * Arrows from an axis.
 */
export const ArrowsFromAxisDashedHorizontal = createAnimatedIcon({
  name: 'ArrowsFromAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})
