import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-narrow-wide/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5h4' }],
  ['path', { d: 'M11 9h7' }],
  ['path', { d: 'M11 13h10' }],
  ['path', { d: 'M3 8l4-4 4 4M7 4v16' }],
]

/**
 * Sorts by size.
 */
export const ArrowUpNarrowWide = createAnimatedIcon({
  name: 'ArrowUpNarrowWide',
  iconNode,
  ...ownMotion,
})
