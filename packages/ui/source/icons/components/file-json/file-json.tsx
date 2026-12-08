import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-json/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M10 12.5c-1.5 0-1.5 1-1.5 2s0 2 1.5 2' }],
  ['path', { d: 'M14 12.5c1.5 0 1.5 1 1.5 2s0 2-1.5 2' }],
]

/**
 * A data file.
 */
export const FileJson = createAnimatedIcon({ name: 'FileJson', iconNode, ...ownMotion })
