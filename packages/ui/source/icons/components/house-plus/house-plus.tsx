import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M12 11v6' }],
  ['path', { d: 'M9 14h6' }],
]

/**
 * Adds a home.
 */
export const HousePlus = createAnimatedIcon({ name: 'HousePlus', iconNode, ...ownMotion })
