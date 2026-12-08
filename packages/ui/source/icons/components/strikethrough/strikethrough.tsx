import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/strikethrough/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16 6c-1-1.300-2.500-2-4-2-2.500 0-4.500 1.600-4.500 3.700 0 1.300.7 2.300 2 3' }],
  ['path', { d: 'M16.500 15c.3.500.5 1.100.5 1.700 0 2-2 3.300-5 3.300-2 0-3.700-.7-4.700-2' }],
  ['path', { d: 'M4 12h16' }],
]

/**
 * Crosses text out.
 */
export const Strikethrough = createAnimatedIcon({ name: 'Strikethrough', iconNode, ...ownMotion })
