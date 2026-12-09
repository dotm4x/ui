import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h10l.5 5a5.5 5.5 0 0 1-11 0z' }],
  ['path', { d: 'M12 13.5V21' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M6.8 8h10.4' }],
]

/**
 * A glass of wine.
 */
export const Wine = createAnimatedIcon({ name: 'Wine', iconNode, ...ownMotion })
