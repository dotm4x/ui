import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cactus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 21V6a3 3 0 0 1 6 0v15' }],
  ['path', { d: 'M9 14H7a2 2 0 0 1-2-2V9' }],
  ['path', { d: 'M15 12h2a2 2 0 0 0 2-2V8' }],
  ['path', { d: 'M5 21h14' }],
]

/**
 * A cactus.
 */
export const Cactus = createAnimatedIcon({ name: 'Cactus', iconNode, ...ownMotion })
