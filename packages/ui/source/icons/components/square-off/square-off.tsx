import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Square is off.
 */
export const SquareOff = createAnimatedIcon({ name: 'SquareOff', iconNode, ...ownMotion })
