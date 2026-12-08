import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-parking-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9.5 17V7H13a3 3 0 0 1 0 6H9.5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Square parking is off.
 */
export const SquareParkingOff = createAnimatedIcon({
  name: 'SquareParkingOff',
  iconNode,
  ...ownMotion,
})
