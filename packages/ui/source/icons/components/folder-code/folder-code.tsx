import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M10 10.5L7.5 13l2.5 2.5' }],
  ['path', { d: 'M14 10.5l2.5 2.5-2.5 2.5' }],
]

/**
 * A folder of code.
 */
export const FolderCode = createAnimatedIcon({ name: 'FolderCode', iconNode, ...ownMotion })
