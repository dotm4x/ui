import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/copy-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 13, height: 13, rx: 2 }],
  ['path', { d: 'M4 16V5a2 2 0 0 1 2-2h11' }],
  ['path', { d: 'M14.5 12.0v5.0' }],
  ['path', { d: 'M12.0 14.5h5.0' }],
]

/**
 * Adds a copy.
 */
export const CopyPlus = createAnimatedIcon({ name: 'CopyPlus', iconNode, ...ownMotion })
