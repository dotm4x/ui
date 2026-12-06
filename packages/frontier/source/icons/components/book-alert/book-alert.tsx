import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M12 6.5v4.5' }],
  ['path', { d: 'M12 14.0h.01' }],
]

/**
 * A book with a problem.
 */
export const BookAlert = createAnimatedIcon({ name: 'BookAlert', iconNode, ...ownMotion })
