import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/smartphone-charging/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 2, width: 10, height: 20, rx: 2 }],
  ['path', { d: 'M13 8l-2.5 4h3L11 16' }],
]

/**
 * A phone charging.
 */
export const SmartphoneCharging = createAnimatedIcon({
  name: 'SmartphoneCharging',
  iconNode,
  ...ownMotion,
})
