import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-terminal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M9 12l2 2-2 2' }],
  ['path', { d: 'M13 17h3' }],
]

/**
 * A script.
 */
export const FileTerminal = createAnimatedIcon({ name: 'FileTerminal', iconNode, ...ownMotion })
