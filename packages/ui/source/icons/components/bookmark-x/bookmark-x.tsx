import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bookmark-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12v18l-6-4-6 4z' }],
  ['path', { d: 'M9.5 7.0l5.0 5.0' }],
  ['path', { d: 'M14.5 7.0l-5.0 5.0' }],
]

/**
 * Clears a mark.
 */
export const BookmarkX = createAnimatedIcon({ name: 'BookmarkX', iconNode, ...ownMotion })
