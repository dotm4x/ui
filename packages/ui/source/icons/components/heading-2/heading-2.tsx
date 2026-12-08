import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M17 12a2 2 0 0 1 4 0c0 3-4 4.5-4 8h4' }],
]

/**
 * A heading of level 2.
 */
export const Heading2 = createAnimatedIcon({ name: 'Heading2', iconNode, ...ownMotion })
