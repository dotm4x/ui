import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/superscript/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 8l9 12' }],
  ['path', { d: 'M13 8L4 20' }],
  ['path', { d: 'M17 5a2 2 0 0 1 4 0c0 2-4 3-4 6h4' }],
]

/**
 * Superscript.
 */
export const Superscript = createAnimatedIcon({ name: 'Superscript', iconNode, ...ownMotion })
