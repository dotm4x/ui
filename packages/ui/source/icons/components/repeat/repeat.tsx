import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/repeat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm17 3 3 3-3 3' }],
  ['path', { d: 'M4 11v-1a4 4 0 0 1 4-4h12' }],
  ['path', { d: 'm7 21-3-3 3-3' }],
  ['path', { d: 'M20 13v1a4 4 0 0 1-4 4H4' }],
]

/**
 * Repeats playback.
 */
export const Repeat = createAnimatedIcon({ name: 'Repeat', iconNode, ...ownMotion })
