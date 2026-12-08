import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M8.9 13l2.25 2.25 4.5 -4.5' }],
]

/**
 * A checked folder.
 */
export const FolderCheck = createAnimatedIcon({ name: 'FolderCheck', iconNode, ...ownMotion })
