import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M12 18L12 12' }],
  ['path', { d: 'M9 15l3 -3 3 3' }],
]

/**
 * Sends a file up.
 */
export const FileUp = createAnimatedIcon({ name: 'FileUp', iconNode, ...ownMotion })
