import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/corner-down-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v7a4 4 0 0 0 4 4h12' }],
  ['path', { d: 'M15 10l5 5-5 5' }],
]

/**
 * Turns a corner.
 */
export const CornerDownRight = createAnimatedIcon({
  name: 'CornerDownRight',
  iconNode,
  ...ownMotion,
})
