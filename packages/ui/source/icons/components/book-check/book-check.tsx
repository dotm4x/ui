import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M9.8 10l2.0 2.0 4.0 -4.0' }],
]

/**
 * A finished book.
 */
export const BookCheck = createAnimatedIcon({ name: 'BookCheck', iconNode, ...ownMotion })
