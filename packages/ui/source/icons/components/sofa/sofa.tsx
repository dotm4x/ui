import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sofa/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M3 11a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v7H3z' }],
  ['path', { d: 'M6 18v2M18 18v2' }],
]

/**
 * A sofa.
 */
export const Sofa = createAnimatedIcon({ name: 'Sofa', iconNode, ...ownMotion })
