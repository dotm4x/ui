import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/server/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 8, rx: 2 }],
  ['rect', { x: 3, y: 13, width: 18, height: 8, rx: 2 }],
  ['path', { d: 'M7 7h.01' }],
  ['path', { d: 'M7 17h.01' }],
]

/**
 * A server.
 */
export const Server = createAnimatedIcon({ name: 'Server', iconNode, ...ownMotion })
