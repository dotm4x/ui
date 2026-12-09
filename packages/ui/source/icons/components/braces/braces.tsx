import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/braces/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3H8a2 2 0 0 0-2 2v5l-2 2 2 2v5a2 2 0 0 0 2 2h1' }],
  ['path', { d: 'M15 3h1a2 2 0 0 1 2 2v5l2 2-2 2v5a2 2 0 0 1-2 2h-1' }],
]

/**
 * Braces.
 */
export const Braces = createAnimatedIcon({ name: 'Braces', iconNode, ...ownMotion })
