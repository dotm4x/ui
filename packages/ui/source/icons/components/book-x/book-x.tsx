import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10.5 7.5l5.0 5.0' }],
  ['path', { d: 'M15.5 7.5l-5.0 5.0' }],
]

/**
 * Discards a book.
 */
export const BookX = createAnimatedIcon({ name: 'BookX', iconNode, ...ownMotion })
