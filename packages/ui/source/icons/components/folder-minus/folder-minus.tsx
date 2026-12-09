import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M9 13h6' }],
]

/**
 * Removes a folder.
 */
export const FolderMinus = createAnimatedIcon({ name: 'FolderMinus', iconNode, ...ownMotion })
