import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-smartphone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8' }],
  ['path', { d: 'M10 19v2' }],
  ['path', { d: 'M8 21h4' }],
  ['path', { d: 'M19 18h.01' }],
  ['rect', { x: 16, y: 12, width: 6, height: 10, rx: 1 }],
]

/**
 * Screens together.
 */
export const MonitorSmartphone = createAnimatedIcon({
  name: 'MonitorSmartphone',
  iconNode,
  ...ownMotion,
})
