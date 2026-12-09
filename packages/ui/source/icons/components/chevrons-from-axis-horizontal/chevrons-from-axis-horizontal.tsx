import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-from-axis-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M9 8l-4 4 4 4' }],
  ['path', { d: 'M15 8l4 4-4 4' }],
]

/**
 * Chevrons from an axis.
 */
export const ChevronsFromAxisHorizontal = createAnimatedIcon({
  name: 'ChevronsFromAxisHorizontal',
  iconNode,
  ...ownMotion,
})
