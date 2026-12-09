import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M10 14v-1.5a2 2 0 0 1 4 0V14' }],
  ['rect', { x: 9, y: 14, width: 6, height: 5, rx: 1 }],
]

/**
 * A locked file.
 */
export const FileLock = createAnimatedIcon({ name: 'FileLock', iconNode, ...ownMotion })
