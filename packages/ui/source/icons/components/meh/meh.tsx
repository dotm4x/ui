import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/meh/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9 9.5h.01M15 9.5h.01' }],
  ['path', { d: 'M8 15h8' }],
]

/**
 * Neutral.
 */
export const Meh = createAnimatedIcon({ name: 'Meh', iconNode, ...ownMotion })
