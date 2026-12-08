import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tally-4/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4v16' }],
  ['path', { d: 'M10 4v16' }],
  ['path', { d: 'M15 4v16' }],
  ['path', { d: 'M20 4v16' }],
]

/**
 * A count of 4.
 */
export const Tally4 = createAnimatedIcon({ name: 'Tally4', iconNode, ...ownMotion })
