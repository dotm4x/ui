import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/database-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z' }],
  ['path', { d: 'M4 6v12c0 1.7 3.6 3 8 3' }],
  ['path', { d: 'M4 12c0 1.7 3.6 3 8 3' }],
  ['path', { d: 'M14.8 17l2.0 2.0 4.0 -4.0' }],
]

/**
 * Data that was saved.
 */
export const DatabaseCheck = createAnimatedIcon({ name: 'DatabaseCheck', iconNode, ...ownMotion })
