import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/split-icon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 20v-8L5 5' }],
  ['path', { d: 'M12 12l7-7' }],
  ['path', { d: 'M4 10V4h6' }],
  ['path', { d: 'M14 4h6v6' }],
]

/**
 * Divides in two.
 */
export const SplitIcon = createAnimatedIcon({ name: 'SplitIcon', iconNode, ...ownMotion })
