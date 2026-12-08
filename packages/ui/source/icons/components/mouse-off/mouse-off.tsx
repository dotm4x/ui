import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mouse-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 3, width: 12, height: 18, rx: 6 }],
  ['path', { d: 'M12 7v4' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Mouse off.
 */
export const MouseOff = createAnimatedIcon({ name: 'MouseOff', iconNode, ...ownMotion })
