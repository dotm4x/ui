import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/coffee/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z' }],
  ['path', { d: 'M17 11h1a3 3 0 0 1 0 6h-1.5' }],
  ['path', { d: 'M8 3v3' }],
  ['path', { d: 'M12 3v3' }],
]

/**
 * A hot drink.
 */
export const Coffee = createAnimatedIcon({ name: 'Coffee', iconNode, ...ownMotion })
