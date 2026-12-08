import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/folders/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 6a1 1 0 0 1 1-1h4l2 2h6a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M3 9v9a2 2 0 0 0 2 2h12' }],
]

/**
 * Several folders.
 */
export const Folders = createAnimatedIcon({ name: 'Folders', iconNode, ...ownMotion })
