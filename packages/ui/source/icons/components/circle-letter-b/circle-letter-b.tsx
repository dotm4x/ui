import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-b/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M9.2 7.52L9.2 16.48M9.2 7.52L12.4 7.52C15.28 7.52 15.28 12 12.4 12L9.2 12M12.4 12C15.6 12 15.6 16.48 12.4 16.48L9.2 16.48',
    },
  ],
]

/**
 * The letter B in a circle.
 */
export const CircleLetterB = createAnimatedIcon({ name: 'CircleLetterB', iconNode, ...ownMotion })
