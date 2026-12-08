import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/copy-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 13, height: 13, rx: 2 }],
  ['path', { d: 'M4 16V5a2 2 0 0 1 2-2h11' }],
  ['path', { d: 'M12.0 12.0l5.0 5.0' }],
  ['path', { d: 'M17.0 12.0l-5.0 5.0' }],
]

/**
 * A copy that failed.
 */
export const CopyX = createAnimatedIcon({ name: 'CopyX', iconNode, ...ownMotion })
