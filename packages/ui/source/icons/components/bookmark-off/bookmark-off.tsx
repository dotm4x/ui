import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bookmark-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12v18l-6-4-6 4z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * A mark that is off.
 */
export const BookmarkOff = createAnimatedIcon({ name: 'BookmarkOff', iconNode, ...ownMotion })
