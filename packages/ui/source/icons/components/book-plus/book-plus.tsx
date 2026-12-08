import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M13 7.5v5.0' }],
  ['path', { d: 'M10.5 10h5.0' }],
]

/**
 * Adds a book.
 */
export const BookPlus = createAnimatedIcon({ name: 'BookPlus', iconNode, ...ownMotion })
