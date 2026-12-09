import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plus-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4v8' }],
  ['path', { d: 'M8 8h8' }],
  ['path', { d: 'M8 19h8' }],
]

/**
 * Plus or minus.
 */
export const PlusMinus = createAnimatedIcon({ name: 'PlusMinus', iconNode, ...ownMotion })
