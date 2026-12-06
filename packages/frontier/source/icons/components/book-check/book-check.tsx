import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M8.4 10.5l2.25 2.25 4.5 -4.5' }],
]

/**
 * A finished book.
 */
export const BookCheck = createAnimatedIcon({ name: 'BookCheck', iconNode, ...ownMotion })
