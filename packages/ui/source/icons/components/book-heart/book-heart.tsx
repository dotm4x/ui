import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  [
    'path',
    { d: 'M13 14c-1.8-1.2-3-2.3-3-3.7a1.6 1.6 0 0 1 3-.5 1.6 1.6 0 0 1 3 .5c0 1.4-1.2 2.5-3 3.7z' },
  ],
]

/**
 * A favorite book.
 */
export const BookHeart = createAnimatedIcon({ name: 'BookHeart', iconNode, ...ownMotion })
