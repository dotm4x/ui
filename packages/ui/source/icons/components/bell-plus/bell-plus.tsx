import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bell-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8' }],
  ['path', { d: 'M10 20a2 2 0 0 0 4 0' }],
  ['path', { d: 'M12 8v6' }],
  ['path', { d: 'M9 11h6' }],
]

/**
 * Adds a notification.
 */
export const BellPlus = createAnimatedIcon({ name: 'BellPlus', iconNode, ...ownMotion })
