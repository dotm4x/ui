import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M14.47 9.53C14.04 8.54 13.04 8.15 12 8.15C10.57 8.15 9.53 8.87 9.53 10.02C9.53 12.38 14.47 11.29 14.47 13.76C14.47 14.92 13.43 15.57 12 15.57C10.9 15.57 9.91 15.13 9.47 14.09',
    },
  ],
  ['path', { d: 'M12 6.77L12 8.15M12 15.57L12 17.23' }],
]

/**
 * A coin.
 */
export const CircleDollarSign = createAnimatedIcon({
  name: 'CircleDollarSign',
  iconNode,
  ...ownMotion,
})
