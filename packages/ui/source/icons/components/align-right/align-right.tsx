import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h16' }],
  ['path', { d: 'M10 12h10' }],
  ['path', { d: 'M7 18h13' }],
]

/**
 * Aligns text to the right.
 */
export const AlignRight = createAnimatedIcon({ name: 'AlignRight', iconNode, ...ownMotion })
