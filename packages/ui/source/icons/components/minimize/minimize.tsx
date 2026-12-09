import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/minimize/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h4a1 1 0 0 0 1-1V4' }],
  ['path', { d: 'M20 9h-4a1 1 0 0 1-1-1V4' }],
  ['path', { d: 'M15 20v-4a1 1 0 0 1 1-1h4' }],
  ['path', { d: 'M9 20v-4a1 1 0 0 0-1-1H4' }],
]

/**
 * Exits full screen.
 */
export const Minimize = createAnimatedIcon({ name: 'Minimize', iconNode, ...ownMotion })
