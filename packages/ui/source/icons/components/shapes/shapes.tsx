import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shapes/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3 17 10H7z' }],
  ['circle', { cx: 7, cy: 17, r: 4 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1 }],
]

/**
 * A triangle, a circle, and a square that stand for a set of icons.
 */
export const Shapes = createAnimatedIcon({ name: 'Shapes', iconNode, ...ownMotion })
