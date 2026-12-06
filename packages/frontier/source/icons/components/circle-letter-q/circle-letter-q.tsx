import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M12 7.52C16.16 7.52 16.16 16.48 12 16.48C7.84 16.48 7.84 7.52 12 7.52Z M12.64 13.92L15.2 16.8',
    },
  ],
]

/**
 * The letter Q in a circle.
 */
export const CircleLetterQ = createAnimatedIcon({ name: 'CircleLetterQ', iconNode, ...ownMotion })
