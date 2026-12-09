import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shrink/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 4L14 10' }],
  ['path', { d: 'M18.5 10h-4.5v-4.5' }],
  ['path', { d: 'M4 20L10 14' }],
  ['path', { d: 'M5.5 14h4.5v4.5' }],
  ['path', { d: 'M4 4L10 10' }],
  ['path', { d: 'M5.5 10h4.5v-4.5' }],
  ['path', { d: 'M20 20L14 14' }],
  ['path', { d: 'M18.5 14h-4.5v4.5' }],
]

/**
 * Draws in from the corners.
 */
export const Shrink = createAnimatedIcon({ name: 'Shrink', iconNode, ...ownMotion })
