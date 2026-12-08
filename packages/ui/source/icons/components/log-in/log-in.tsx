import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/log-in/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4' }],
  ['path', { d: 'M4 12L14 12' }],
  ['path', { d: 'M10 8l4 4 -4 4' }],
]

/**
 * Signs in.
 */
export const LogIn = createAnimatedIcon({ name: 'LogIn', iconNode, ...ownMotion })
