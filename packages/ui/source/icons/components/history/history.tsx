import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/history/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9a9 9 0 1 1-1 4' }],
  ['path', { d: 'M3 4v5h5' }],
  ['path', { d: 'M12 7v5l3 2' }],
]

/**
 * Past activity.
 */
export const History = createAnimatedIcon({ name: 'History', iconNode, ...ownMotion })
