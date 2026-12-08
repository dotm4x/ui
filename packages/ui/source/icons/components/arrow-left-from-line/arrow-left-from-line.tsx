import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-left-from-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 12L3 12' }],
  ['path', { d: 'M7 8l-4 4 4 4' }],
  ['path', { d: 'M21 4v16' }],
]

/**
 * Leaves a line to the left.
 */
export const ArrowLeftFromLine = createAnimatedIcon({
  name: 'ArrowLeftFromLine',
  iconNode,
  ...ownMotion,
})
