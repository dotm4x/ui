import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M11 17l.5-2 4-4a1.4 1.4 0 0 1 2 2l-4 4z' }],
]

/**
 * Edits a file.
 */
export const FilePen = createAnimatedIcon({ name: 'FilePen', iconNode, ...ownMotion })
