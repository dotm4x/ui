import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M13.5 11.5l1.5 1.5' }],
  ['circle', { cx: 11.5, cy: 9.5, r: 2.5 }],
]

/**
 * Searches a book.
 */
export const BookSearch = createAnimatedIcon({ name: 'BookSearch', iconNode, ...ownMotion })
