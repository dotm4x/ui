import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 12L12 3' }],
  ['path', { d: 'M8 7l4 -4 4 4' }],
  ['path', { d: 'M12 12L12 21' }],
  ['path', { d: 'M8 17l4 4 4 -4' }],
]

/**
 * Moves up and down.
 */
export const MoveVertical = createAnimatedIcon({ name: 'MoveVertical', iconNode, ...ownMotion })
