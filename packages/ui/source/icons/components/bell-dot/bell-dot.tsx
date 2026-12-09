import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bell-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 4.2A6 6 0 0 0 6 10c0 5-2 6-2 7h16c0-1-2-2-2-6' }],
  ['path', { d: 'M10 20a2 2 0 0 0 4 0' }],
  ['circle', { cx: 18, cy: 6, r: 2.5 }],
]

/**
 * An unread notification.
 */
export const BellDot = createAnimatedIcon({ name: 'BellDot', iconNode, ...ownMotion })
