import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 12L12 2' }],
  ['path', { d: 'M9 5l3 -3 3 3' }],
  ['path', { d: 'M12 12L12 22' }],
  ['path', { d: 'M9 19l3 3 3 -3' }],
  ['path', { d: 'M12 12L2 12' }],
  ['path', { d: 'M5 9l-3 3 3 3' }],
  ['path', { d: 'M12 12L22 12' }],
  ['path', { d: 'M19 9l3 3 -3 3' }],
]

/**
 * Moves in any direction.
 */
export const Move = createAnimatedIcon({ name: 'Move', iconNode, ...ownMotion })
