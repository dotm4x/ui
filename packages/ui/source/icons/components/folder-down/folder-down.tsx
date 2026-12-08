import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 10L12 16' }],
  ['path', { d: 'M9 13l3 3 3 -3' }],
]

/**
 * Brings a folder down.
 */
export const FolderDown = createAnimatedIcon({ name: 'FolderDown', iconNode, ...ownMotion })
