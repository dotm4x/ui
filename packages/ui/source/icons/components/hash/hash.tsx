import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3L8 21' }],
  ['path', { d: 'M16 3l-2 18' }],
  ['path', { d: 'M4 9h17' }],
  ['path', { d: 'M3 15h17' }],
]

/**
 * A hash sign.
 */
export const Hash = createAnimatedIcon({ name: 'Hash', iconNode, ...ownMotion })
