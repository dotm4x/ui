import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-parking-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.5 17V7H13a3 3 0 0 1 0 6H9.5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Circle parking is off.
 */
export const CircleParkingOff = createAnimatedIcon({
  name: 'CircleParkingOff',
  iconNode,
  ...ownMotion,
})
