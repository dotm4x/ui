import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/expand/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 10L20 4' }],
  ['path', { d: 'M15.5 4h4.5v4.5' }],
  ['path', { d: 'M10 14L4 20' }],
  ['path', { d: 'M8.5 20h-4.5v-4.5' }],
  ['path', { d: 'M10 10L4 4' }],
  ['path', { d: 'M8.5 4h-4.5v4.5' }],
  ['path', { d: 'M14 14L20 20' }],
  ['path', { d: 'M15.5 20h4.5v-4.5' }],
]

/**
 * Grows to the corners.
 */
export const Expand = createAnimatedIcon({ name: 'Expand', iconNode, ...ownMotion })
