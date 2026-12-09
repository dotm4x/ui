import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/margin-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M4 3h16' }],
  ['path', { d: 'M12 3v5' }],
  ['path', { d: 'M4 21h16' }],
  ['path', { d: 'M12 16v5' }],
]

/**
 * Outer space of a box.
 */
export const MarginVertical = createAnimatedIcon({ name: 'MarginVertical', iconNode, ...ownMotion })
