import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lock-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 11, width: 14, height: 10, rx: 2 }],
  ['path', { d: 'M8 11V7a4 4 0 0 1 7.5-2' }],
]

/**
 * Something unlocked.
 */
export const LockOpen = createAnimatedIcon({ name: 'LockOpen', iconNode, ...ownMotion })
