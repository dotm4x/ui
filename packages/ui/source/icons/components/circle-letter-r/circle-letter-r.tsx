import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-r/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M9.28 16.48L9.28 7.52L12.16 7.52C15.36 7.52 15.36 12.64 12.16 12.64L9.28 12.64M11.84 12.64L14.72 16.48',
    },
  ],
]

/**
 * The letter R in a circle.
 */
export const CircleLetterR = createAnimatedIcon({ name: 'CircleLetterR', iconNode, ...ownMotion })
