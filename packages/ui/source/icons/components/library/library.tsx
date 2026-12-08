import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/library/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16' }],
  ['path', { d: 'M9 8v12' }],
  ['path', { d: 'M13 4v16' }],
  ['path', { d: 'M16 5l4 15' }],
]

/**
 * Books on a shelf.
 */
export const Library = createAnimatedIcon({ name: 'Library', iconNode, ...ownMotion })
