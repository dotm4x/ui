import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M10 13v-1a2 2 0 0 1 4 0v1' }],
  ['rect', { x: 9, y: 13, width: 6, height: 4, rx: 1 }],
]

/**
 * A locked folder.
 */
export const FolderLock = createAnimatedIcon({ name: 'FolderLock', iconNode, ...ownMotion })
