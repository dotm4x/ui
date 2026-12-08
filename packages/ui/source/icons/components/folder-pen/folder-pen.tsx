import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M10 17l.5-2 4-4a1.4 1.4 0 0 1 2 2l-4 4z' }],
]

/**
 * Renames a folder.
 */
export const FolderPen = createAnimatedIcon({ name: 'FolderPen', iconNode, ...ownMotion })
