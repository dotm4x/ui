import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/apple/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M12 8c-2-2-7-1.5-7 4 0 4 2.5 9 5 9 1 0 1-.5 2-.5s1 .5 2 .5c2.5 0 5-5 5-9 0-5.5-5-6-7-4z',
    },
  ],
  ['path', { d: 'M12 8c0-3 1-4.5 3-5' }],
]

/**
 * An apple.
 */
export const Apple = createAnimatedIcon({ name: 'Apple', iconNode, ...ownMotion })
