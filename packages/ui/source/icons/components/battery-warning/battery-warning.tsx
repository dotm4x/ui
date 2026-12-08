import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/battery-warning/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 17, height: 10, rx: 2 }],
  ['path', { d: 'M22 11v2' }],
  ['path', { d: 'M10.5 9.5v3' }],
  ['path', { d: 'M10.5 14.5h.01' }],
]

/**
 * Low and failing.
 */
export const BatteryWarning = createAnimatedIcon({ name: 'BatteryWarning', iconNode, ...ownMotion })
