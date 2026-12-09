import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-pound-sterling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    { d: 'M14.4 9.6C13.8 7.8 10.2 7.5 10.5 10.2L10.8 16.2M9.3 16.2L14.7 16.2M9.6 12.3L13.2 12.3' },
  ],
]

/**
 * A pound sterling coin.
 */
export const CirclePoundSterling = createAnimatedIcon({
  name: 'CirclePoundSterling',
  iconNode,
  ...ownMotion,
})
