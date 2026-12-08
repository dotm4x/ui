import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M9.5 10.5l5.0 5.0' }],
  ['path', { d: 'M14.5 10.5l-5.0 5.0' }],
]

/**
 * A rejected folder.
 */
export const FolderX = createAnimatedIcon({ name: 'FolderX', iconNode, ...ownMotion })
