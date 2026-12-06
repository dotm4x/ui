import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M9.5 8.0l5.0 5.0' }],
  ['path', { d: 'M14.5 8.0l-5.0 5.0' }],
]

/**
 * Discards a book.
 */
export const BookX = createAnimatedIcon({ name: 'BookX', iconNode, ...ownMotion })
