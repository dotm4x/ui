import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M7 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L8.500 4.600A1 1 0 0 0 7 5.500Z' },
  ],
]

/**
 * Plays media.
 */
export const Play = createAnimatedIcon({ name: 'Play', iconNode, ...ownMotion })
