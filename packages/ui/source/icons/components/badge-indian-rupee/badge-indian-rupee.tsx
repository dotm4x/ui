import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-indian-rupee/animation.js'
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
      d: 'M9.6 8.4L14.4 8.4M9.6 10.8L14.4 10.8M10.8 8.4C13.8 8.4 13.8 13.2 10.8 13.2L10.2 13.2L13.8 16.2',
    },
  ],
]

/**
 * A indian rupee badge.
 */
export const BadgeIndianRupee = createAnimatedIcon({
  name: 'BadgeIndianRupee',
  iconNode,
  ...ownMotion,
})
