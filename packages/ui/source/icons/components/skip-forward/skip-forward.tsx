import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/skip-forward/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M6 6.5v11a1 1 0 0 0 1.500.8l7.500-5.500a1 1 0 0 0 0-1.600L7.500 5.700A1 1 0 0 0 6 6.500Z',
    },
  ],
  ['path', { d: 'M19 5v14' }],
]

/**
 * Goes to the next track.
 */
export const SkipForward = createAnimatedIcon({ name: 'SkipForward', iconNode, ...ownMotion })
