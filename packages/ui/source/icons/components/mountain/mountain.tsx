import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mountain/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 20L9 6l4 8 3-5 6 11z' }],
  ['path', { d: 'M6.5 11l2.5 2 2.5-2' }],
]

/**
 * A mountain.
 */
export const Mountain = createAnimatedIcon({ name: 'Mountain', iconNode, ...ownMotion })
