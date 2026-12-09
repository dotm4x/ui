import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * No location.
 */
export const MapPinOff = createAnimatedIcon({ name: 'MapPinOff', iconNode, ...ownMotion })
