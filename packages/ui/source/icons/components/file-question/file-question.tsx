import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-question/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M10 12.5a2 2 0 1 1 2.8 1.8c-.5.2-.8.5-.8 1.2' }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * An unknown file.
 */
export const FileQuestion = createAnimatedIcon({ name: 'FileQuestion', iconNode, ...ownMotion })
