import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/badge-cent/animation.js'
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
    { d: 'M13.8 9.6C12.6 7.8 10.2 8.4 10.2 12C10.2 15.6 12.6 16.2 13.8 14.4M12 7.2L12 16.8' },
  ],
]

/**
 * A cent badge.
 */
export const BadgeCent = createAnimatedIcon({ name: 'BadgeCent', iconNode, ...ownMotion })
