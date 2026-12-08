import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trash-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7h16' }],
  ['path', { d: 'M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }],
  ['path', { d: 'm6 7 1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Trash is off.
 */
export const TrashOff = createAnimatedIcon({ name: 'TrashOff', iconNode, ...ownMotion })
