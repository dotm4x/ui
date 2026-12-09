import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/server-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 18, height: 7, rx: 1 }],
  ['path', { d: 'M7 6.5h.01M7 17.5h.01' }],
  ['path', { d: 'M6 6l12 12' }],
]

/**
 * A server that is off.
 */
export const ServerOff = createAnimatedIcon({ name: 'ServerOff', iconNode, ...ownMotion })
