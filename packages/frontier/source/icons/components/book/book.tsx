import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
]

/**
 * Represents reference material to read.
 */
export const Book = createAnimatedIcon({ name: 'Book', iconNode, ...ownMotion })
