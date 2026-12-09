import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-left-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 8L4 8' }],
  ['path', { d: 'M8 4l-4 4 4 4' }],
  ['path', { d: 'M4 16L20 16' }],
  ['path', { d: 'M16 12l4 4 -4 4' }],
]

/**
 * Goes both ways.
 */
export const ArrowLeftRight = createAnimatedIcon({ name: 'ArrowLeftRight', iconNode, ...ownMotion })
