import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M17 12l3-2v10' }],
]

/**
 * A heading of level 1.
 */
export const Heading1 = createAnimatedIcon({ name: 'Heading1', iconNode, ...ownMotion })
