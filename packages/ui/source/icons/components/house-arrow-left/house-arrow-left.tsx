import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-arrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M16 16L8 16' }],
  ['path', { d: 'M11 13l-3 3 3 3' }],
]

/**
 * Back home.
 */
export const HouseArrowLeft = createAnimatedIcon({ name: 'HouseArrowLeft', iconNode, ...ownMotion })
