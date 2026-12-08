import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M13 13.5L13 6.5' }],
  ['path', { d: 'M10 9.5l3 -3 3 3' }],
]

/**
 * Shares a book.
 */
export const BookUp = createAnimatedIcon({ name: 'BookUp', iconNode, ...ownMotion })
