import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-diff/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M12 10.0v5.0' }],
  ['path', { d: 'M9.5 12.5h5.0' }],
  ['path', { d: 'M9.5 17h5.0' }],
]

/**
 * Changes in a file.
 */
export const FileDiff = createAnimatedIcon({ name: 'FileDiff', iconNode, ...ownMotion })
