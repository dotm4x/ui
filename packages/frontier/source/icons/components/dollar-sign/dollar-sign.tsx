import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v20' }],
  ['path', { d: 'M17 7c0-2-2-3-5-3s-5 1.5-5 4 2 3 5 3.5 5 1.5 5 4-2 4-5 4-5-1-5-3' }],
]

/**
 * Dollars.
 */
export const DollarSign = createAnimatedIcon({ name: 'DollarSign', iconNode, ...ownMotion })
