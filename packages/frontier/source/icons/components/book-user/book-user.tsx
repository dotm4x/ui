import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/book-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 21h14v-2' }],
  ['path', { d: 'M9.5 14a2.5 2.5 0 0 1 5 0' }],
  ['circle', { cx: 12, cy: 9, r: 1.5 }],
]

/**
 * A book of a person.
 */
export const BookUser = createAnimatedIcon({ name: 'BookUser', iconNode, ...ownMotion })
