import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pi/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 7h14' }],
  ['path', { d: 'M9 7v12' }],
  ['path', { d: 'M15 7v8a2 2 0 0 0 2 2' }],
]

/**
 * Pi.
 */
export const Pi = createAnimatedIcon({ name: 'Pi', iconNode, ...ownMotion })
