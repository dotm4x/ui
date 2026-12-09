import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M14.5 11.5l1.5 1.5' }],
  ['circle', { cx: 12.5, cy: 9.5, r: 2.5 }],
]

/**
 * Searches a book.
 */
export const BookSearch = createAnimatedIcon({ name: 'BookSearch', iconNode, ...ownMotion })
