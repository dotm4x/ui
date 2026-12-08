import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hammer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 5l6 6-3 3-6-6z' }],
  ['path', { d: 'M12.5 11.5L4 20' }],
]

/**
 * A hammer.
 */
export const Hammer = createAnimatedIcon({ name: 'Hammer', iconNode, ...ownMotion })
