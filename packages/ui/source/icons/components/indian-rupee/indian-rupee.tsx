import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/indian-rupee/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M7.6 5.4L16.4 5.4M7.6 9.8L16.4 9.8M9.8 5.4C15.3 5.4 15.3 14.2 9.8 14.2L8.7 14.2L15.3 19.7',
    },
  ],
]

/**
 * The indian rupee symbol.
 */
export const IndianRupee = createAnimatedIcon({ name: 'IndianRupee', iconNode, ...ownMotion })
