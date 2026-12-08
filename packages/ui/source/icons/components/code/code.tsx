import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm8 8-4 4 4 4' }],
  ['path', { d: 'm16 8 4 4-4 4' }],
  ['path', { d: 'm14 5-4 14' }],
]

/**
 * Represents source code.
 */
export const Code = createAnimatedIcon({ name: 'Code', iconNode, ...ownMotion })
