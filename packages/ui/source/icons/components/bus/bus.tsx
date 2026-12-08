import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 16, height: 15, rx: 2 }],
  ['path', { d: 'M4 11h16' }],
  ['path', { d: 'M7 18v3' }],
  ['path', { d: 'M17 18v3' }],
  ['path', { d: 'M8 14.5h.01' }],
  ['path', { d: 'M16 14.5h.01' }],
]

/**
 * A bus.
 */
export const Bus = createAnimatedIcon({ name: 'Bus', iconNode, ...ownMotion })
