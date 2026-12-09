import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/log-out/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4' }],
  ['path', { d: 'M9 12h11' }],
  ['path', { d: 'm16 8 4 4-4 4' }],
]

/**
 * Ends the current session.
 */
export const LogOut = createAnimatedIcon({ name: 'LogOut', iconNode, ...ownMotion })
