import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-from-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M9 8l-4 4 4 4' }],
  ['path', { d: 'M15 8l4 4-4 4' }],
]

/**
 * Chevrons from an axis.
 */
export const ChevronsFromAxisDashedHorizontal = createAnimatedIcon({
  name: 'ChevronsFromAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})
