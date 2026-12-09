import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/moon-star/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z' }],
  ['path', { d: 'M18 3v5' }],
  ['path', { d: 'M15.5 5.5h5' }],
]

/**
 * Night.
 */
export const MoonStar = createAnimatedIcon({ name: 'MoonStar', iconNode, ...ownMotion })
