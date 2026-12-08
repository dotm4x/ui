import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/indent-decrease/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M11 12h10' }],
  ['path', { d: 'M11 18h10' }],
  ['path', { d: 'M7 10l-4 4 4 4' }],
]

/**
 * Outdents text.
 */
export const IndentDecrease = createAnimatedIcon({ name: 'IndentDecrease', iconNode, ...ownMotion })
