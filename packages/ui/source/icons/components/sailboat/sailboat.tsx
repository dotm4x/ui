import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sailboat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 3L4 15h7z' }],
  ['path', { d: 'M14 7l5 8h-5z' }],
  ['path', { d: 'M3 18c3 3 6-1 9 1s6 2 9-1' }],
]

/**
 * A sailboat.
 */
export const Sailboat = createAnimatedIcon({ name: 'Sailboat', iconNode, ...ownMotion })
