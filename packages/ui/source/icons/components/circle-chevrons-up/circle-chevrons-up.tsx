import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-chevrons-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 11.5l4-4 4 4' }],
  ['path', { d: 'M8 16l4-4 4 4' }],
]

/**
 * Two chevrons up.
 */
export const CircleChevronsUp = createAnimatedIcon({
  name: 'CircleChevronsUp',
  iconNode,
  ...ownMotion,
})
