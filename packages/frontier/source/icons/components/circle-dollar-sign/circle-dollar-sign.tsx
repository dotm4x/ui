import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M15 9.5a3 2 0 0 0-3-1.5 2.5 2 0 0 0 0 4 2.5 2 0 0 1 0 4 3 2 0 0 1-3-1.5' }],
  ['path', { d: 'M12 6.5v1.5M12 16v1.5' }],
]

/**
 * A coin.
 */
export const CircleDollarSign = createAnimatedIcon({
  name: 'CircleDollarSign',
  iconNode,
  ...ownMotion,
})
