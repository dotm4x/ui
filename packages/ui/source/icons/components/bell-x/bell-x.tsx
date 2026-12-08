import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bell-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7z' }],
  ['path', { d: 'M10 20a2 2 0 0 0 4 0' }],
  ['path', { d: 'M9.5 8.5l5.0 5.0' }],
  ['path', { d: 'M14.5 8.5l-5.0 5.0' }],
]

/**
 * A dismissed notification.
 */
export const BellX = createAnimatedIcon({ name: 'BellX', iconNode, ...ownMotion })
