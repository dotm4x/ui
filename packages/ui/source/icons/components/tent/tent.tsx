import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 20L12 4l9 16z' }],
  ['path', { d: 'M9 20l3-6 3 6' }],
  ['path', { d: 'M2 20h20' }],
]

/**
 * A tent.
 */
export const Tent = createAnimatedIcon({ name: 'Tent', iconNode, ...ownMotion })
