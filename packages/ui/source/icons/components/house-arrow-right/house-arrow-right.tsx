import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M8 16L16 16' }],
  ['path', { d: 'M13 13l3 3 -3 3' }],
]

/**
 * On to home.
 */
export const HouseArrowRight = createAnimatedIcon({
  name: 'HouseArrowRight',
  iconNode,
  ...ownMotion,
})
