import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 12, r: 1 }],
]

/**
 * A square with a dot.
 */
export const SquareDot = createAnimatedIcon({ name: 'SquareDot', iconNode, ...ownMotion })
