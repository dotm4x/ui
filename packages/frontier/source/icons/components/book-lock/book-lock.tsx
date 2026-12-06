import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M10.5 9V8a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 9.5, y: 9, width: 5, height: 4.5, rx: 1 }],
]

/**
 * A locked book.
 */
export const BookLock = createAnimatedIcon({ name: 'BookLock', iconNode, ...ownMotion })
