import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-wide-narrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 6h7' }],
  ['path', { d: 'M14 12h5' }],
  ['path', { d: 'M14 18h3' }],
  ['path', { d: 'M3 8l4-4 4 4M7 4v16' }],
]

/**
 * Sorts by size.
 */
export const ArrowUpWideNarrow = createAnimatedIcon({
  name: 'ArrowUpWideNarrow',
  iconNode,
  ...ownMotion,
})
