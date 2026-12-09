import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-wide-narrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 6h7' }],
  ['path', { d: 'M14 12h5' }],
  ['path', { d: 'M14 18h3' }],
  ['path', { d: 'M3 16l4 4 4-4M7 20V4' }],
]

/**
 * Sorts by size.
 */
export const ArrowDownWideNarrow = createAnimatedIcon({
  name: 'ArrowDownWideNarrow',
  iconNode,
  ...ownMotion,
})
