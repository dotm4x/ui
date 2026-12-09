import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 3, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
]

/**
 * A screen.
 */
export const Monitor = createAnimatedIcon({ name: 'Monitor', iconNode, ...ownMotion })
