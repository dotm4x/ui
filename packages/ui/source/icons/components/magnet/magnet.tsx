import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/magnet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h5v8a3 3 0 0 0 6 0V4h5v8a8 8 0 0 1-16 0z' }],
  ['path', { d: 'M4 8h5' }],
  ['path', { d: 'M15 8h5' }],
]

/**
 * A magnet.
 */
export const Magnet = createAnimatedIcon({ name: 'Magnet', iconNode, ...ownMotion })
