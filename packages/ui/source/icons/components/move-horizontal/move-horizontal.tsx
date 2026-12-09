import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 12L3 12' }],
  ['path', { d: 'M7 8l-4 4 4 4' }],
  ['path', { d: 'M12 12L21 12' }],
  ['path', { d: 'M17 8l4 4 -4 4' }],
]

/**
 * Moves sideways.
 */
export const MoveHorizontal = createAnimatedIcon({ name: 'MoveHorizontal', iconNode, ...ownMotion })
