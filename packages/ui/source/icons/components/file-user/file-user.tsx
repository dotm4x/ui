import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8.5 18.5a3.5 3.5 0 0 1 7 0' }],
  ['circle', { cx: 12, cy: 13, r: 2 }],
]

/**
 * A file of a person.
 */
export const FileUser = createAnimatedIcon({ name: 'FileUser', iconNode, ...ownMotion })
