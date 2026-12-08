import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wrench-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M15 3a5 5 0 0 0-4.5 7L3.5 17a2.1 2.1 0 0 0 3 3l7-7A5 5 0 0 0 20.5 7l-3 3-3.5-3.5 3-3A5 5 0 0 0 15 3z',
    },
  ],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Wrench is off.
 */
export const WrenchOff = createAnimatedIcon({ name: 'WrenchOff', iconNode, ...ownMotion })
