import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/network/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 3, width: 6, height: 5, rx: 1 }],
  ['rect', { x: 2, y: 16, width: 6, height: 5, rx: 1 }],
  ['rect', { x: 16, y: 16, width: 6, height: 5, rx: 1 }],
  ['path', { d: 'M12 8v4M5 16v-4h14v4' }],
]

/**
 * A network.
 */
export const Network = createAnimatedIcon({ name: 'Network', iconNode, ...ownMotion })
