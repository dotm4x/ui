import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wind/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8h10a2.5 2.5 0 1 0-2.5-2.5' }],
  ['path', { d: 'M3 12h15a3 3 0 1 1-3 3' }],
  ['path', { d: 'M3 16h6' }],
]

/**
 * Wind.
 */
export const Wind = createAnimatedIcon({ name: 'Wind', iconNode, ...ownMotion })
