import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M9 16a3 3 0 0 1 6 0' }],
  ['circle', { cx: 12, cy: 11.5, r: 1.5 }],
]

/**
 * A folder of a person.
 */
export const FolderUser = createAnimatedIcon({ name: 'FolderUser', iconNode, ...ownMotion })
