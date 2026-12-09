import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M14 15l2 2' }],
  ['circle', { cx: 11.5, cy: 12.5, r: 3 }],
]

/**
 * Searches a folder.
 */
export const FolderSearch = createAnimatedIcon({ name: 'FolderSearch', iconNode, ...ownMotion })
