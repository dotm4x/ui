import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M12 13L12 8' }],
  ['path', { d: 'M9.5 10.5l2.5 -2.5 2.5 2.5' }],
]

/**
 * Sends from a screen.
 */
export const MonitorUp = createAnimatedIcon({ name: 'MonitorUp', iconNode, ...ownMotion })
