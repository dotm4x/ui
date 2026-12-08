import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/maximize-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 3h6v6' }],
  ['path', { d: 'M9 21H3v-6' }],
  ['path', { d: 'M21 3l-7.5 7.5' }],
  ['path', { d: 'M3 21l7.5-7.5' }],
]

/**
 * Expands.
 */
export const Maximize2 = createAnimatedIcon({ name: 'Maximize2', iconNode, ...ownMotion })
