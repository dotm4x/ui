import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/backpack/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21V10a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v11z' }],
  ['path', { d: 'M9 21v-5h6v5' }],
  ['path', { d: 'M9 5V3h6v2' }],
]

/**
 * A backpack.
 */
export const Backpack = createAnimatedIcon({ name: 'Backpack', iconNode, ...ownMotion })
