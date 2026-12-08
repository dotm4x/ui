import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-ccw/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 12a8 8 0 1 0 2.5-5.8' }],
  ['path', { d: 'M4 4v4.5h4.5' }],
]

/**
 * Goes back a few seconds.
 */
export const RotateCcw = createAnimatedIcon({ name: 'RotateCcw', iconNode, ...ownMotion })
