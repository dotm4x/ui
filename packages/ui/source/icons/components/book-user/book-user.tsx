import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/book-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2z' }],
  ['path', { d: 'M5 19a2 2 0 0 0 2 2h12v-4' }],
  ['path', { d: 'M10 14a3 3 0 0 1 6 0' }],
  ['circle', { cx: 13, cy: 8.5, r: 1.8 }],
]

/**
 * A book of a person.
 */
export const BookUser = createAnimatedIcon({ name: 'BookUser', iconNode, ...ownMotion })
