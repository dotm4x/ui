import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-euro/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M14.4 9.6C12.6 7.2 9.6 8.4 9.6 12C9.6 15.6 12.6 16.8 14.4 14.4M9 11.1L13.2 11.1M9 12.9L13.2 12.9',
    },
  ],
]

/**
 * A euro coin.
 */
export const CircleEuro = createAnimatedIcon({ name: 'CircleEuro', iconNode, ...ownMotion })
