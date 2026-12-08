import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M9.5 11.5l5.0 5.0' }],
  ['path', { d: 'M14.5 11.5l-5.0 5.0' }],
]

/**
 * Removes a home.
 */
export const HouseX = createAnimatedIcon({ name: 'HouseX', iconNode, ...ownMotion })
