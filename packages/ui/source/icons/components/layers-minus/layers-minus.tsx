import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layers-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 5-9 5-9-5z' }],
  ['path', { d: 'M3 13l9 5 3-1.7' }],
  ['path', { d: 'M15 19h6' }],
]

/**
 * Removes a layer.
 */
export const LayersMinus = createAnimatedIcon({ name: 'LayersMinus', iconNode, ...ownMotion })
