import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/star-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Not a favorite.
 */
export const StarOff = createAnimatedIcon({ name: 'StarOff', iconNode, ...ownMotion })
