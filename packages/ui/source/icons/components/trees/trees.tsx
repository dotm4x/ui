import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/trees/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 4l4 6h-2l3 5H3l3-5H4z' }],
  ['path', { d: 'M8 15v6' }],
  ['path', { d: 'M17 8l4 7h-8' }],
  ['path', { d: 'M17 15v6' }],
]

/**
 * A forest.
 */
export const Trees = createAnimatedIcon({ name: 'Trees', iconNode, ...ownMotion })
