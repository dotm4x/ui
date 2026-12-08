import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/margin-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M3 12h5' }],
  ['path', { d: 'M21 4v16' }],
  ['path', { d: 'M16 12h5' }],
]

/**
 * Outer space of a box.
 */
export const MarginHorizontal = createAnimatedIcon({
  name: 'MarginHorizontal',
  iconNode,
  ...ownMotion,
})
