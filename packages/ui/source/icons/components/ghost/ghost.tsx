import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ghost/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21V11a7 7 0 0 1 14 0v10l-3-2-2 2-2-2-2 2-2-2z' }],
  ['path', { d: 'M9.5 11h.01M14.5 11h.01' }],
]

/**
 * A ghost.
 */
export const Ghost = createAnimatedIcon({ name: 'Ghost', iconNode, ...ownMotion })
