import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/compass/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'm15.5 8.5-2 5-5 2 2-5z' }],
]

/**
 * Guides the way to a destination.
 */
export const Compass = createAnimatedIcon({ name: 'Compass', iconNode, ...ownMotion })
