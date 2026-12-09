import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sticky-note-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14a2 2 0 0 1 2 2v9l-7 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z' }],
  ['path', { d: 'M14 21v-5a1 1 0 0 1 1-1h6' }],
  ['path', { d: 'M6.4 10l2.25 2.25 4.5 -4.5' }],
]

/**
 * A done note.
 */
export const StickyNoteCheck = createAnimatedIcon({
  name: 'StickyNoteCheck',
  iconNode,
  ...ownMotion,
})
