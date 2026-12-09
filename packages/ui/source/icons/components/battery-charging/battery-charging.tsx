import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/battery-charging/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 17, height: 10, rx: 2 }],
  ['path', { d: 'M22 11v2' }],
  ['path', { d: 'M12 9l-3 3h4l-3 3' }],
]

/**
 * Charging.
 */
export const BatteryCharging = createAnimatedIcon({
  name: 'BatteryCharging',
  iconNode,
  ...ownMotion,
})
