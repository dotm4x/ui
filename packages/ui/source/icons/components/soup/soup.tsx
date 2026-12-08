import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/soup/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12a9 9 0 0 0 18 0z' }],
  ['path', { d: 'M8 5c-1 1.5 1 2.5 0 4' }],
  ['path', { d: 'M12 5c-1 1.5 1 2.5 0 4' }],
  ['path', { d: 'M16 5c-1 1.5 1 2.5 0 4' }],
]

/**
 * A hot bowl.
 */
export const Soup = createAnimatedIcon({ name: 'Soup', iconNode, ...ownMotion })
