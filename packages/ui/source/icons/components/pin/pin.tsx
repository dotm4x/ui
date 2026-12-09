import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pin/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6l-1 7 3 3v2H7v-2l3-3z' }],
  ['path', { d: 'M12 15v6' }],
]

/**
 * Pins.
 */
export const Pin = createAnimatedIcon({ name: 'Pin', iconNode, ...ownMotion })
