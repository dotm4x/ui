import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 12V6a1.5 1.5 0 0 1 3 0v5' }],
  ['path', { d: 'M10 11V4a1.5 1.5 0 0 1 3 0v7' }],
  ['path', { d: 'M13 11V5a1.5 1.5 0 0 1 3 0v7' }],
  [
    'path',
    {
      d: 'M16 12V8a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-4a1.5 1.5 0 0 1 2.5-1.5L7 15',
    },
  ],
]

/**
 * An open hand.
 */
export const Hand = createAnimatedIcon({ name: 'Hand', iconNode, ...ownMotion })
