import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  [
    'path',
    {
      d: 'M12 14c-1.5-1-2.6-2-2.6-3.2a1.3 1.3 0 0 1 2.6-.4 1.3 1.3 0 0 1 2.6.4c0 1.2-1.1 2.2-2.6 3.2z',
    },
  ],
]

/**
 * A favorite book.
 */
export const BookHeart = createAnimatedIcon({ name: 'BookHeart', iconNode, ...ownMotion })
