import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bath/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z' }],
  ['path', { d: 'M6 11V5a2 2 0 0 1 4 0v1' }],
  ['path', { d: 'M8 7h4' }],
  ['path', { d: 'M7 19l-1 2M17 19l1 2' }],
]

/**
 * A bathtub.
 */
export const Bath = createAnimatedIcon({ name: 'Bath', iconNode, ...ownMotion })
