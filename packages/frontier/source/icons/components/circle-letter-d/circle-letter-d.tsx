import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M9.44 7.52L9.44 16.48M9.44 7.52L11.68 7.52C16.48 7.52 16.48 16.48 11.68 16.48L9.44 16.48',
    },
  ],
]

/**
 * The letter D in a circle.
 */
export const CircleLetterD = createAnimatedIcon({ name: 'CircleLetterD', iconNode, ...ownMotion })
