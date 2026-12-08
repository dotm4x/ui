import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/map-pin-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21c-4-4-7-7.5-7-11a7 7 0 0 1 14 0c0 3.5-3 7-7 11z' }],
  ['path', { d: 'M13.5 11.5l1.5 1.5' }],
  ['circle', { cx: 11.5, cy: 9.5, r: 2.5 }],
]

/**
 * Searches a place.
 */
export const MapPinSearch = createAnimatedIcon({ name: 'MapPinSearch', iconNode, ...ownMotion })
