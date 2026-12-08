import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/repeat-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 3l3 3-3 3' }],
  ['path', { d: 'M4 11v-1a4 4 0 0 1 4-4h12' }],
  ['path', { d: 'M7 21l-3-3 3-3' }],
  ['path', { d: 'M20 13v1a4 4 0 0 1-4 4H4' }],
  ['path', { d: 'M11 10.5l1.5-1v5' }],
]

/**
 * Repeats one.
 */
export const Repeat1 = createAnimatedIcon({ name: 'Repeat1', iconNode, ...ownMotion })
