import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/battery-low/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 17, height: 10, rx: 2 }],
  ['path', { d: 'M22 11v2' }],
  ['path', { d: 'M6 11v2' }],
]

/**
 * Little charge.
 */
export const BatteryLow = createAnimatedIcon({ name: 'BatteryLow', iconNode, ...ownMotion })
