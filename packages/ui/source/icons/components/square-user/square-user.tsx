import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 12, cy: 10, r: 3 }],
  ['path', { d: 'M7 19a5 5 0 0 1 10 0' }],
]

/**
 * A person in a square.
 */
export const SquareUser = createAnimatedIcon({ name: 'SquareUser', iconNode, ...ownMotion })
