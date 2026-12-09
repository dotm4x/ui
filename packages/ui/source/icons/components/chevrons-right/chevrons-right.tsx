import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm6 7 5 5-5 5' }],
  ['path', { d: 'm13 7 5 5-5 5' }],
]

/**
 * Jumps to the last item.
 */
export const ChevronsRight = createAnimatedIcon({ name: 'ChevronsRight', iconNode, ...ownMotion })
