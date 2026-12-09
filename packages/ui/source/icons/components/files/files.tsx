import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/files/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 2H9a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7z' }],
  ['path', { d: 'M15 2v5h5' }],
  ['path', { d: 'M4 7v13a2 2 0 0 0 2 2h9' }],
]

/**
 * Several files.
 */
export const Files = createAnimatedIcon({ name: 'Files', iconNode, ...ownMotion })
