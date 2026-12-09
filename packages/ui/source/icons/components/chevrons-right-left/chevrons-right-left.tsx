import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-right-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7l5 5-5 5' }],
  ['path', { d: 'M20 7l-5 5 5 5' }],
]

/**
 * Narrows.
 */
export const ChevronsRightLeft = createAnimatedIcon({
  name: 'ChevronsRightLeft',
  iconNode,
  ...ownMotion,
})
