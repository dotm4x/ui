import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-to-axis-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M8 5l4 4 4-4' }],
  ['path', { d: 'M8 19l4-4 4 4' }],
]

/**
 * Chevrons to an axis.
 */
export const ChevronsToAxisVertical = createAnimatedIcon({
  name: 'ChevronsToAxisVertical',
  iconNode,
  ...ownMotion,
})
