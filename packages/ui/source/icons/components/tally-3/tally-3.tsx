import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tally-3/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4v16' }],
  ['path', { d: 'M12 4v16' }],
  ['path', { d: 'M18 4v16' }],
]

/**
 * A count of 3.
 */
export const Tally3 = createAnimatedIcon({ name: 'Tally3', iconNode, ...ownMotion })
