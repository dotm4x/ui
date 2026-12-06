import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-g/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M14.88 9.44C13.6 7.2 9.44 7.2 9.44 12C9.44 16.8 13.92 16.8 14.88 14.56L14.88 12.32L12.32 12.32',
    },
  ],
]

/**
 * The letter G in a circle.
 */
export const CircleLetterG = createAnimatedIcon({ name: 'CircleLetterG', iconNode, ...ownMotion })
