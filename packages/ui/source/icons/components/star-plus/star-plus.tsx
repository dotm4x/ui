import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/star-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z' }],
  ['path', { d: 'M12 10.3v4.4' }],
  ['path', { d: 'M9.8 12.5h4.4' }],
]

/**
 * A rating with a change.
 */
export const StarPlus = createAnimatedIcon({ name: 'StarPlus', iconNode, ...ownMotion })
