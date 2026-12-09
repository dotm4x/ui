import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tally-5/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4v16' }],
  ['path', { d: 'M10 4v16' }],
  ['path', { d: 'M15 4v16' }],
  ['path', { d: 'M20 4v16' }],
  ['path', { d: 'M3 17L21 7' }],
]

/**
 * A count of 5.
 */
export const Tally5 = createAnimatedIcon({ name: 'Tally5', iconNode, ...ownMotion })
