import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layers-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 5-9 5-9-5z' }],
  ['path', { d: 'M3 13l9 5 9-5' }],
]

/**
 * Two layers.
 */
export const Layers2 = createAnimatedIcon({ name: 'Layers2', iconNode, ...ownMotion })
