import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 12H5' }],
  ['path', { d: 'm11 6-6 6 6 6' }],
]

/**
 * Points back to the previous destination.
 */
export const ArrowLeft = createAnimatedIcon({ name: 'ArrowLeft', iconNode, ...ownMotion })
