import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-euro/animation.js'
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
      d: 'M14.4 9.6C12.6 7.2 9.6 8.4 9.6 12C9.6 15.6 12.6 16.8 14.4 14.4M9 11.1L13.2 11.1M9 12.9L13.2 12.9',
    },
  ],
]

/**
 * A euro badge.
 */
export const BadgeEuro = createAnimatedIcon({ name: 'BadgeEuro', iconNode, ...ownMotion })
