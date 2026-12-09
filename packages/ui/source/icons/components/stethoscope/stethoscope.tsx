import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stethoscope/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3v6a5 5 0 0 0 10 0V3' }],
  ['path', { d: 'M10 14v2a5 5 0 0 0 10 0v-2' }],
  ['circle', { cx: 20, cy: 12, r: 2 }],
]

/**
 * A stethoscope.
 */
export const Stethoscope = createAnimatedIcon({ name: 'Stethoscope', iconNode, ...ownMotion })
