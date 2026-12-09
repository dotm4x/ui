import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cooking-pot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z' }],
  ['path', { d: 'M2 13h2M20 13h2' }],
  ['path', { d: 'M7 11V9a5 3 0 0 1 10 0v2' }],
]

/**
 * A pot.
 */
export const CookingPot = createAnimatedIcon({ name: 'CookingPot', iconNode, ...ownMotion })
