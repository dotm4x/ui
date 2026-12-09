import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/traffic-light/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 2, width: 10, height: 20, rx: 3 }],
  ['path', { d: 'M12 7h.01' }],
  ['path', { d: 'M12 12h.01' }],
  ['path', { d: 'M12 17h.01' }],
]

/**
 * A traffic light.
 */
export const TrafficLight = createAnimatedIcon({ name: 'TrafficLight', iconNode, ...ownMotion })
