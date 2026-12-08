import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-wifi/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M8.5 13a5 5 0 0 1 7 0' }],
  ['path', { d: 'M10.5 15.5a2 2 0 0 1 3 0' }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * A connected home.
 */
export const HouseWifi = createAnimatedIcon({ name: 'HouseWifi', iconNode, ...ownMotion })
