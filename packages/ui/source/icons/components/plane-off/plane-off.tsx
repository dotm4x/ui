import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plane-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M10.5 9V4.5a1.5 1.5 0 0 1 3 0V9l7.5 5v2l-7.5-2.5V18l2.5 2v1.5L12 20.5l-4 1V20l2.5-2v-4.5L3 16v-2z',
    },
  ],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Plane is off.
 */
export const PlaneOff = createAnimatedIcon({ name: 'PlaneOff', iconNode, ...ownMotion })
