import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h12' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M3 18h9' }],
  ['path', { d: 'M18 9v8' }],
  ['path', { d: 'M14 13h8' }],
]

/**
 * Adds to a list.
 */
export const ListPlus = createAnimatedIcon({ name: 'ListPlus', iconNode, ...ownMotion })
