import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-from-axis-dashed-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h2M8 12h2M14 12h2M19 12h2' }],
  ['path', { d: 'M8 9l4-4 4 4' }],
  ['path', { d: 'M8 15l4 4 4-4' }],
]

/**
 * Chevrons from an axis.
 */
export const ChevronsFromAxisDashedVertical = createAnimatedIcon({
  name: 'ChevronsFromAxisDashedVertical',
  iconNode,
  ...ownMotion,
})
