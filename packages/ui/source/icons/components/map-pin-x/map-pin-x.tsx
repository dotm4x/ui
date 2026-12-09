import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['path', { d: 'M9.5 7.5l5.0 5.0' }],
  ['path', { d: 'M14.5 7.5l-5.0 5.0' }],
]

/**
 * A rejected place.
 */
export const MapPinX = createAnimatedIcon({ name: 'MapPinX', iconNode, ...ownMotion })
