import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M12 8.0v5.0' }],
  ['path', { d: 'M9.5 10.5h5.0' }],
]

/**
 * Adds a book.
 */
export const BookPlus = createAnimatedIcon({ name: 'BookPlus', iconNode, ...ownMotion })
