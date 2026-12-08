import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z' }],
  ['path', { d: 'M19 16v4' }],
  ['path', { d: 'M17 18h4' }],
]

/**
 * Marks something new or highlighted.
 */
export const Sparkles = createAnimatedIcon({ name: 'Sparkles', iconNode, ...ownMotion })
