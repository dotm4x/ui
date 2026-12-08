import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h12' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M15 11l5 5' }],
  ['path', { d: 'M20 11l-5 5' }],
]

/**
 * Clears a list.
 */
export const ListX = createAnimatedIcon({ name: 'ListX', iconNode, ...ownMotion })
