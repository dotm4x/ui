import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-open/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 7c-2-2-5-2.5-9-2v13c4-.5 7 0 9 2 2-2 5-2.5 9-2V5c-4-.5-7 0-9 2z' }],
  ['path', { d: 'M12 7v13' }],
]

/**
 * An open book.
 */
export const BookOpen = createAnimatedIcon({ name: 'BookOpen', iconNode, ...ownMotion })
