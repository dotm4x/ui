import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sprout-leaf/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21v-9' }],
  ['path', { d: 'M12 12C12 8 9 6 4 6c0 4 3 6 8 6z' }],
  ['path', { d: 'M12 14c0-4 3-7 8-7 0 4-3 7-8 7z' }],
  ['path', { d: 'M7 21h10' }],
]

/**
 * New growth.
 */
export const SproutLeaf = createAnimatedIcon({ name: 'SproutLeaf', iconNode, ...ownMotion })
