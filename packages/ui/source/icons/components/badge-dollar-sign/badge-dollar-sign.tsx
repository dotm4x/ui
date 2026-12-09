import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M12 2.5 L15.14 4.42 L18.72 5.28 L19.58 8.86 L21.5 12 L19.58 15.14 L18.72 18.72 L15.14 19.58 L12 21.5 L8.86 19.58 L5.28 18.72 L4.42 15.14 L2.5 12 L4.42 8.86 L5.28 5.28 L8.86 4.42z',
    },
  ],
  [
    'path',
    {
      d: 'M14.47 9.53C14.04 8.54 13.04 8.15 12 8.15C10.57 8.15 9.53 8.87 9.53 10.02C9.53 12.38 14.47 11.29 14.47 13.76C14.47 14.92 13.43 15.57 12 15.57C10.9 15.57 9.91 15.13 9.47 14.09',
    },
  ],
  ['path', { d: 'M12 6.77L12 8.15M12 15.57L12 17.23' }],
]

/**
 * A price badge.
 */
export const BadgeDollarSign = createAnimatedIcon({
  name: 'BadgeDollarSign',
  iconNode,
  ...ownMotion,
})
