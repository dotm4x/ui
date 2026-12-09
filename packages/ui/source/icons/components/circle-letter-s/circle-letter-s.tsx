import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-s/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M14.56 9.12C13.92 7.2 9.44 7.2 9.44 9.76C9.44 12.32 14.56 11.68 14.56 14.24C14.56 16.8 10.08 16.8 9.44 14.88',
    },
  ],
]

/**
 * The letter S in a circle.
 */
export const CircleLetterS = createAnimatedIcon({ name: 'CircleLetterS', iconNode, ...ownMotion })
