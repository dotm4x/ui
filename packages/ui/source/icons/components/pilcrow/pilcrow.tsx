import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pilcrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 4v16' }],
  ['path', { d: 'M16 4v16' }],
  ['path', { d: 'M20 4H9a5 5 0 0 0 0 10h2' }],
]

/**
 * A paragraph.
 */
export const Pilcrow = createAnimatedIcon({ name: 'Pilcrow', iconNode, ...ownMotion })
