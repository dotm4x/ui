import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dollar-sign/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M16.5 7.5C15.7 5.7 13.9 5 12 5C9.4 5 7.5 6.3 7.5 8.4C7.5 12.7 16.5 10.7 16.5 15.2C16.5 17.3 14.6 18.5 12 18.5C10 18.5 8.2 17.7 7.4 15.8',
    },
  ],
  ['path', { d: 'M12 2.5L12 5M12 18.5L12 21.5' }],
]

/**
 * Dollars.
 */
export const DollarSign = createAnimatedIcon({ name: 'DollarSign', iconNode, ...ownMotion })
