import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tree-pine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l5 7h-2.5l4.5 7H5l4.5-7H7z' }],
  ['path', { d: 'M12 17v4' }],
]

/**
 * A pine.
 */
export const TreePine = createAnimatedIcon({ name: 'TreePine', iconNode, ...ownMotion })
