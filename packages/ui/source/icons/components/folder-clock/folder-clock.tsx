import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 11.5V13l1 1' }],
  ['circle', { cx: 12, cy: 13, r: 3.5 }],
]

/**
 * A recent folder.
 */
export const FolderClock = createAnimatedIcon({ name: 'FolderClock', iconNode, ...ownMotion })
