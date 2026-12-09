import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sticky-note-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14a2 2 0 0 1 2 2v9l-7 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z' }],
  ['path', { d: 'M14 21v-5a1 1 0 0 1 1-1h6' }],
  ['path', { d: 'M10 7v6' }],
  ['path', { d: 'M7 10h6' }],
]

/**
 * Adds a note.
 */
export const StickyNotePlus = createAnimatedIcon({ name: 'StickyNotePlus', iconNode, ...ownMotion })
