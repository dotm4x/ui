import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['circle', { cx: 12, cy: 10, r: 2 }],
]

/**
 * Marks a place or an address.
 */
export const MapPin = createAnimatedIcon({ name: 'MapPin', iconNode, ...ownMotion })
