import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-q/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M11.96 7.36C16.12 7.36 16.12 16.32 11.96 16.32C7.8 16.32 7.8 7.36 11.96 7.36Z M12.6 13.76L15.16 16.64',
    },
  ],
]

/**
 * The letter Q in a circle.
 */
export const CircleLetterQ = createAnimatedIcon({ name: 'CircleLetterQ', iconNode, ...ownMotion })
