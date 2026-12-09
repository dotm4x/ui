import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ruler/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 20, height: 8, rx: 1 }],
  ['path', { d: 'M6 8v3' }],
  ['path', { d: 'M10 8v4' }],
  ['path', { d: 'M14 8v3' }],
  ['path', { d: 'M18 8v4' }],
]

/**
 * A ruler.
 */
export const Ruler = createAnimatedIcon({ name: 'Ruler', iconNode, ...ownMotion })
