import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/upload/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 16V4' }],
  ['path', { d: 'm7 9 5-5 5 5' }],
  ['path', { d: 'M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3' }],
]

/**
 * Sends a file to a destination.
 */
export const Upload = createAnimatedIcon({ name: 'Upload', iconNode, ...ownMotion })
