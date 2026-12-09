import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/battery-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 17, height: 10, rx: 2 }],
  ['path', { d: 'M22 11v2' }],
  ['path', { d: 'M10.5 9.5v5.0' }],
  ['path', { d: 'M8.0 12h5.0' }],
]

/**
 * Adds charge.
 */
export const BatteryPlus = createAnimatedIcon({ name: 'BatteryPlus', iconNode, ...ownMotion })
