import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M12 8L12 13' }],
  ['path', { d: 'M9.5 10.5l2.5 2.5 2.5 -2.5' }],
]

/**
 * Takes to a screen.
 */
export const MonitorDown = createAnimatedIcon({ name: 'MonitorDown', iconNode, ...ownMotion })
