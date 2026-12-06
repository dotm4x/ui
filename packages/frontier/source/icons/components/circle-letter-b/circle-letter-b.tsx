import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-b/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M9.44 7.52L9.44 16.48M9.44 7.52L12.64 7.52C15.52 7.52 15.52 12 12.64 12L9.44 12M12.64 12C15.84 12 15.84 16.48 12.64 16.48L9.44 16.48',
    },
  ],
]

/**
 * The letter B in a circle.
 */
export const CircleLetterB = createAnimatedIcon({ name: 'CircleLetterB', iconNode, ...ownMotion })
