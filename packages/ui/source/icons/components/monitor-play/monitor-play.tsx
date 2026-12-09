import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-play/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M10 8l5 2.5-5 2.5z' }],
]

/**
 * Plays on a screen.
 */
export const MonitorPlay = createAnimatedIcon({ name: 'MonitorPlay', iconNode, ...ownMotion })
