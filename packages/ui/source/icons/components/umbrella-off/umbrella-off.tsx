import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/umbrella-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12a9 9 0 0 1 18 0z' }],
  ['path', { d: 'M12 12v7a2 2 0 0 0 4 0' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Umbrella is off.
 */
export const UmbrellaOff = createAnimatedIcon({ name: 'UmbrellaOff', iconNode, ...ownMotion })
