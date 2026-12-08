import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8.9 15l2.25 2.25 4.5 -4.5' }],
]

/**
 * A checked file.
 */
export const FileCheck = createAnimatedIcon({ name: 'FileCheck', iconNode, ...ownMotion })
