import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folder-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }],
  ['path', { d: 'M12 11v-1.8M12 15v1.8M10 13h-1.8M14 13h1.8' }],
  ['circle', { cx: 12, cy: 13, r: 2 }],
]

/**
 * Settings of a folder.
 */
export const FolderCog = createAnimatedIcon({ name: 'FolderCog', iconNode, ...ownMotion })
