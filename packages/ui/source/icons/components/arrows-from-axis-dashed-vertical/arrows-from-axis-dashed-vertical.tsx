import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-from-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h2M8 12h2M14 12h2M19 12h2' }],
  ['path', { d: 'M12 10L12 3' }],
  ['path', { d: 'M9 6l3 -3 3 3' }],
  ['path', { d: 'M12 14L12 21' }],
  ['path', { d: 'M9 18l3 3 3 -3' }],
]

/**
 * Arrows from an axis.
 */
export const ArrowsFromAxisDashedVertical = createAnimatedIcon({
  name: 'ArrowsFromAxisDashedVertical',
  iconNode,
  ...ownMotion,
})
