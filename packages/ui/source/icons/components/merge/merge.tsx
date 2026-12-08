import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/merge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4v8l-6 8' }],
  ['path', { d: 'M12 12l6 8' }],
  ['path', { d: 'M8 8l4-4 4 4' }],
]

/**
 * Joins into one.
 */
export const Merge = createAnimatedIcon({ name: 'Merge', iconNode, ...ownMotion })
