import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 18V6a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v2' }],
  ['path', { d: 'M3 18 5.5 10H22l-2.5 8z' }],
]

/**
 * Represents an open folder or an empty collection.
 */
export const FolderOpen = createAnimatedIcon({ name: 'FolderOpen', iconNode, ...ownMotion })
