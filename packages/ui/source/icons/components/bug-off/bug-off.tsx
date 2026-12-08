import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bug-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 8, width: 10, height: 12, rx: 5 }],
  ['path', { d: 'M9 8V7a3 3 0 0 1 6 0v1' }],
  ['path', { d: 'M3 9l4 2M21 9l-4 2' }],
  ['path', { d: 'M3 14h4M17 14h4' }],
  ['path', { d: 'M4 20l4-2M20 20l-4-2' }],
  ['path', { d: 'M12 12v8' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Bug is off.
 */
export const BugOff = createAnimatedIcon({ name: 'BugOff', iconNode, ...ownMotion })
