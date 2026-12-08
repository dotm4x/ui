import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8.5 12l2.5 2.5 5 -5' }],
]

/**
 * A checked box.
 */
export const SquareCheck = createAnimatedIcon({ name: 'SquareCheck', iconNode, ...ownMotion })
