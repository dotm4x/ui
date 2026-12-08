import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/skip-back/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M18 6.5v11a1 1 0 0 1-1.5.8L9 12.8a1 1 0 0 1 0-1.6l7.500-5.500a1 1 0 0 1 1.500.8Z' },
  ],
  ['path', { d: 'M5 5v14' }],
]

/**
 * Goes to the previous track.
 */
export const SkipBack = createAnimatedIcon({ name: 'SkipBack', iconNode, ...ownMotion })
