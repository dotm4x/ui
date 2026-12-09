import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tally-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 4v16' }],
  ['path', { d: 'M16 4v16' }],
]

/**
 * A count of 2.
 */
export const Tally2 = createAnimatedIcon({ name: 'Tally2', iconNode, ...ownMotion })
