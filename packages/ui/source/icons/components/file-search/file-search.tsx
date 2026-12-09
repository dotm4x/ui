import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M14 17l2 2' }],
  ['circle', { cx: 11.5, cy: 14.5, r: 3 }],
]

/**
 * Searches a file.
 */
export const FileSearch = createAnimatedIcon({ name: 'FileSearch', iconNode, ...ownMotion })
