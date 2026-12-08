import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-down-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 20l5-5 5 5' }],
  ['path', { d: 'M7 4l5 5 5-5' }],
]

/**
 * Folds in.
 */
export const ChevronsDownUp = createAnimatedIcon({ name: 'ChevronsDownUp', iconNode, ...ownMotion })
