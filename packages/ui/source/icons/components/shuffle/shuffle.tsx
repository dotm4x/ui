import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shuffle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h4l10 12h4' }],
  ['path', { d: 'M3 18h4L17 6h4' }],
  ['path', { d: 'M18 3l3 3-3 3' }],
  ['path', { d: 'M18 15l3 3-3 3' }],
]

/**
 * Mixes the order.
 */
export const Shuffle = createAnimatedIcon({ name: 'Shuffle', iconNode, ...ownMotion })
