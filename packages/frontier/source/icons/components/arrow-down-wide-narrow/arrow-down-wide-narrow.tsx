import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-wide-narrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5h10' }],
  ['path', { d: 'M11 9h7' }],
  ['path', { d: 'M11 13h4' }],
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
