import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevrons-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 8l4 4 4-4' }],
  ['path', { d: 'M8 12.5l4 4 4-4' }],
]

/**
 * Two chevrons down.
 */
export const CircleChevronsDown = createAnimatedIcon({
  name: 'CircleChevronsDown',
  iconNode,
  ...ownMotion,
})
