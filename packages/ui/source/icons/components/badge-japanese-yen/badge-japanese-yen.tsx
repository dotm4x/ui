import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-japanese-yen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M12 2.5 L15.14 4.42 L18.72 5.28 L19.58 8.86 L21.5 12 L19.58 15.14 L18.72 18.72 L15.14 19.58 L12 21.5 L8.86 19.58 L5.28 18.72 L4.42 15.14 L2.5 12 L4.42 8.86 L5.28 5.28 L8.86 4.42z',
    },
  ],
  ['path', { d: 'M9.6 7.8L12 12L14.4 7.8M12 12L12 16.2M9.9 12.9L14.1 12.9M9.9 14.7L14.1 14.7' }],
]

/**
 * A japanese yen badge.
 */
export const BadgeJapaneseYen = createAnimatedIcon({
  name: 'BadgeJapaneseYen',
  iconNode,
  ...ownMotion,
})
