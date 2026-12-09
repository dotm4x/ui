import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/star-half/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L9.2 8.7 3 9.6 7.5 14l-1.1 6.2 5.6-2.9z' }],
  ['path', { d: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3' }],
]

/**
 * Half a rating.
 */
export const StarHalf = createAnimatedIcon({ name: 'StarHalf', iconNode, ...ownMotion })
