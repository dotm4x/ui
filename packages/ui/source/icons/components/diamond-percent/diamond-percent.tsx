import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diamond-percent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 9-9 9-9-9z' }],
  ['path', { d: 'M14.5 9.5l-5 5' }],
  ['path', { d: 'M10 10h.01' }],
  ['path', { d: 'M14 14h.01' }],
]

/**
 * A discount diamond.
 */
export const DiamondPercent = createAnimatedIcon({ name: 'DiamondPercent', iconNode, ...ownMotion })
