import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M9.5 8.0l5.0 5.0' }],
  ['path', { d: 'M14.5 8.0l-5.0 5.0' }],
]

/**
 * A screen that was closed.
 */
export const MonitorX = createAnimatedIcon({ name: 'MonitorX', iconNode, ...ownMotion })
