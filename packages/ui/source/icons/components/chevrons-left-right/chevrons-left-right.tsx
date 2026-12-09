import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-left-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 7l-5 5 5 5' }],
  ['path', { d: 'M15 7l5 5-5 5' }],
]

/**
 * Widens.
 */
export const ChevronsLeftRight = createAnimatedIcon({
  name: 'ChevronsLeftRight',
  iconNode,
  ...ownMotion,
})
