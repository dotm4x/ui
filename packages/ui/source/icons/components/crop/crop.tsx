import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/crop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 2v14a2 2 0 0 0 2 2h14' }],
  ['path', { d: 'M2 6h14a2 2 0 0 1 2 2v14' }],
]

/**
 * Crops.
 */
export const Crop = createAnimatedIcon({ name: 'Crop', iconNode, ...ownMotion })
