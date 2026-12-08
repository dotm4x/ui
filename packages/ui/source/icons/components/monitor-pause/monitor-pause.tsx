import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-pause/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M10 8v5' }],
  ['path', { d: 'M14 8v5' }],
]

/**
 * Pauses on a screen.
 */
export const MonitorPause = createAnimatedIcon({ name: 'MonitorPause', iconNode, ...ownMotion })
