import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-turkish-lira/animation.js'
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
      d: 'M10.8 7.8L10.8 16.2M9 11.4L14.4 9.6M9 13.5L14.4 11.7M13.8 10.8C13.8 13.8 12.6 15.6 10.8 16.2',
    },
  ],
]

/**
 * A turkish lira badge.
 */
export const BadgeTurkishLira = createAnimatedIcon({
  name: 'BadgeTurkishLira',
  iconNode,
  ...ownMotion,
})
