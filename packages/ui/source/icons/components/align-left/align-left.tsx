import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/align-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h16' }],
  ['path', { d: 'M4 12h10' }],
  ['path', { d: 'M4 18h13' }],
]

/**
 * Aligns text to the left.
 */
export const AlignLeft = createAnimatedIcon({ name: 'AlignLeft', iconNode, ...ownMotion })
