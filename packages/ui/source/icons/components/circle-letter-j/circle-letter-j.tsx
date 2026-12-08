import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-j/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M14.08 7.47L14.08 13.87C14.08 16.43 12.16 16.75 11.2 16.43C10.24 16.11 9.92 15.15 9.92 14.51',
    },
  ],
]

/**
 * The letter J in a circle.
 */
export const CircleLetterJ = createAnimatedIcon({ name: 'CircleLetterJ', iconNode, ...ownMotion })
