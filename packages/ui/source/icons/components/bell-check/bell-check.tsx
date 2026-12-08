import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bell-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7z' }],
  ['path', { d: 'M10 20a2 2 0 0 0 4 0' }],
  ['path', { d: 'M8.8 11l2.0 2.0 4.0 -4.0' }],
]

/**
 * A notification that was read.
 */
export const BellCheck = createAnimatedIcon({ name: 'BellCheck', iconNode, ...ownMotion })
