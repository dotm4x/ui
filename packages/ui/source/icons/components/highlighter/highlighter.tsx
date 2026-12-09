import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/highlighter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 14l8-10 4 4-10 8z' }],
  ['path', { d: 'M9 14l-3 4 2 2 3-4' }],
  ['path', { d: 'M3 21h18' }],
]

/**
 * Highlights.
 */
export const Highlighter = createAnimatedIcon({ name: 'Highlighter', iconNode, ...ownMotion })
