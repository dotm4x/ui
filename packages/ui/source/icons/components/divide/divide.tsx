import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/divide/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 12h14' }],
  ['path', { d: 'M12 6h.01' }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * Divides.
 */
export const Divide = createAnimatedIcon({ name: 'Divide', iconNode, ...ownMotion })
