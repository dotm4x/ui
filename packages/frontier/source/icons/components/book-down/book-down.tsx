import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M12 7L12 13' }],
  ['path', { d: 'M9 10l3 3 3 -3' }],
]

/**
 * Downloads a book.
 */
export const BookDown = createAnimatedIcon({ name: 'BookDown', iconNode, ...ownMotion })
