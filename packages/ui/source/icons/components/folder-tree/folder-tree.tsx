import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-tree/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3h3l1.5 1.5H21V10h-9z' }],
  ['path', { d: 'M12 14h3l1.5 1.5H21V21h-9z' }],
  ['path', { d: 'M4 3v13a1 1 0 0 0 1 1h3' }],
  ['path', { d: 'M4 7h4' }],
]

/**
 * Nested folders.
 */
export const FolderTree = createAnimatedIcon({ name: 'FolderTree', iconNode, ...ownMotion })
