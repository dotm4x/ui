import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 16L12 10' }],
  ['path', { d: 'M9 13l3 -3 3 3' }],
]

/**
 * Sends a folder up.
 */
export const FolderUp = createAnimatedIcon({ name: 'FolderUp', iconNode, ...ownMotion })
