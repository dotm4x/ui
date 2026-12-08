import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bookmark-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12v18l-6-4-6 4z' }],
  ['path', { d: 'M9.5 9.5h5.0' }],
]

/**
 * Removes a mark.
 */
export const BookmarkMinus = createAnimatedIcon({ name: 'BookmarkMinus', iconNode, ...ownMotion })
