import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-to-axis-dashed-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
  ['path', { d: 'M5 8l4 4-4 4' }],
  ['path', { d: 'M19 8l-4 4 4 4' }],
]

/**
 * Chevrons to an axis.
 */
export const ChevronsToAxisDashedHorizontal = createAnimatedIcon({
  name: 'ChevronsToAxisDashedHorizontal',
  iconNode,
  ...ownMotion,
})
