import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-3/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M17 10.5h3l-2 3.5a3 3 0 1 1-1.5 5.5' }],
]

/**
 * A heading of level 3.
 */
export const Heading3 = createAnimatedIcon({ name: 'Heading3', iconNode, ...ownMotion })
