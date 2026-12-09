import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M11.5 8.5V7.5a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 10.5, y: 8.5, width: 5, height: 4.5, rx: 1 }],
]

/**
 * A locked book.
 */
export const BookLock = createAnimatedIcon({ name: 'BookLock', iconNode, ...ownMotion })
