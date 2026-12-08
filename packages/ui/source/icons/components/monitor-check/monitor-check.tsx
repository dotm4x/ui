import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M8.4 10.5l2.25 2.25 4.5 -4.5' }],
]

/**
 * A screen that works.
 */
export const MonitorCheck = createAnimatedIcon({ name: 'MonitorCheck', iconNode, ...ownMotion })
