import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-stop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['rect', { x: 9.5, y: 7.5, width: 5, height: 5, rx: 1 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
]

/**
 * Stops on a screen.
 */
export const MonitorStop = createAnimatedIcon({ name: 'MonitorStop', iconNode, ...ownMotion })
