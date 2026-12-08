import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/skull/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 11a7 7 0 0 1 14 0c0 3-1.5 4.5-3 5.5V19H8v-2.5C6.5 15.5 5 14 5 11z' }],
  ['path', { d: 'M9 11h.01M15 11h.01' }],
  ['path', { d: 'M10 19v2M14 19v2' }],
]

/**
 * A skull.
 */
export const Skull = createAnimatedIcon({ name: 'Skull', iconNode, ...ownMotion })
