import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-up-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20v-7a4 4 0 0 1 4-4h12' }],
  ['path', { d: 'M15 14l5-5-5-5' }],
]

/**
 * Turns a corner.
 */
export const CornerUpRight = createAnimatedIcon({ name: 'CornerUpRight', iconNode, ...ownMotion })
