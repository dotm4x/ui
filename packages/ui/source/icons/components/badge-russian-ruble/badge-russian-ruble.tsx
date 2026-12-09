import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-russian-ruble/animation.js'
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
    { d: 'M10.2 16.2L10.2 7.8L12.6 7.8C15.6 7.8 15.6 12.6 12.6 12.6L10.2 12.6M9 14.4L13.8 14.4' },
  ],
]

/**
 * A russian ruble badge.
 */
export const BadgeRussianRuble = createAnimatedIcon({
  name: 'BadgeRussianRuble',
  iconNode,
  ...ownMotion,
})
