import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['path', { d: 'M12 7.5v5.0' }],
  ['path', { d: 'M9.5 10h5.0' }],
]

/**
 * Adds a place.
 */
export const MapPinPlus = createAnimatedIcon({ name: 'MapPinPlus', iconNode, ...ownMotion })
