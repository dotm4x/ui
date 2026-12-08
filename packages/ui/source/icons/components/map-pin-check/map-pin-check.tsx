import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['path', { d: 'M8.8 10l2.0 2.0 4.0 -4.0' }],
]

/**
 * A confirmed place.
 */
export const MapPinCheck = createAnimatedIcon({ name: 'MapPinCheck', iconNode, ...ownMotion })
