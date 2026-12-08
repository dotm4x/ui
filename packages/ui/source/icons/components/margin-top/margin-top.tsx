import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/margin-top/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M4 3h16' }],
  ['path', { d: 'M12 3v5' }],
]

/**
 * Outer space of a box.
 */
export const MarginTop = createAnimatedIcon({ name: 'MarginTop', iconNode, ...ownMotion })
