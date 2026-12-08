import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/route-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 19, r: 2 }],
  ['circle', { cx: 18, cy: 5, r: 2 }],
  ['path', { d: 'M8 19h8.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Route is off.
 */
export const RouteOff = createAnimatedIcon({ name: 'RouteOff', iconNode, ...ownMotion })
