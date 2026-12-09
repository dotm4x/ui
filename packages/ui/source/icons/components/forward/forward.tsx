import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/forward/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 17l5-5-5-5' }],
  ['path', { d: 'M20 12h-9a7 7 0 0 0-7 7v1' }],
]

/**
 * Forwards.
 */
export const Forward = createAnimatedIcon({ name: 'Forward', iconNode, ...ownMotion })
