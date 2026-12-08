import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/margin/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M3 8v8' }],
  ['path', { d: 'M21 8v8' }],
  ['path', { d: 'M8 3h8' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * Outer space of a box.
 */
export const Margin = createAnimatedIcon({ name: 'Margin', iconNode, ...ownMotion })
