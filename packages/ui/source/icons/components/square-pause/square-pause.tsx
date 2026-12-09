import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-pause/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M10 9v6' }],
  ['path', { d: 'M14 9v6' }],
]

/**
 * Pauses, in a square.
 */
export const SquarePause = createAnimatedIcon({ name: 'SquarePause', iconNode, ...ownMotion })
