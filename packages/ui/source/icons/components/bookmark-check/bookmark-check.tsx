import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bookmark-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12v18l-6-4-6 4z' }],
  ['path', { d: 'M8.8 9.5l2.0 2.0 4.0 -4.0' }],
]

/**
 * A saved mark.
 */
export const BookmarkCheck = createAnimatedIcon({ name: 'BookmarkCheck', iconNode, ...ownMotion })
