import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-4/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M19 10v9' }],
  ['path', { d: 'M19 10l-4 6h6' }],
]

/**
 * A heading of level 4.
 */
export const Heading4 = createAnimatedIcon({ name: 'Heading4', iconNode, ...ownMotion })
