import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/badge-dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M12 2.5 L15.14 4.42 L18.72 5.28 L19.58 8.86 L21.5 12 L19.58 15.14 L18.72 18.72 L15.14 19.58 L12 21.5 L8.86 19.58 L5.28 18.72 L4.42 15.14 L2.5 12 L4.42 8.86 L5.28 5.28 L8.86 4.42z',
    },
  ],
  ['path', { d: 'M15 9.5a3 2 0 0 0-3-1.5 2.5 2 0 0 0 0 4 2.5 2 0 0 1 0 4 3 2 0 0 1-3-1.5' }],
  ['path', { d: 'M12 6.5v1.5M12 16v1.5' }],
]

/**
 * A price badge.
 */
export const BadgeDollarSign = createAnimatedIcon({
  name: 'BadgeDollarSign',
  iconNode,
  ...ownMotion,
})
