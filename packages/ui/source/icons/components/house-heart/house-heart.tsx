import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  [
    'path',
    {
      d: 'M12 18c-2-1.3-3.5-2.7-3.5-4.2a1.8 1.8 0 0 1 3.5-.5 1.8 1.8 0 0 1 3.5.5c0 1.5-1.5 2.9-3.5 4.2z',
    },
  ],
]

/**
 * A loved home.
 */
export const HouseHeart = createAnimatedIcon({ name: 'HouseHeart', iconNode, ...ownMotion })
