import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/traffic-cone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4l4 18H6z' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M8.7 9h6.6' }],
  ['path', { d: 'M7.4 15h9.2' }],
]

/**
 * Works ahead.
 */
export const TrafficCone = createAnimatedIcon({ name: 'TrafficCone', iconNode, ...ownMotion })
