import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-help/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5' }],
  ['path', { d: 'M12 17h.01' }],
]

/**
 * Offers help or an explanation.
 */
export const CircleHelp = createAnimatedIcon({ name: 'CircleHelp', iconNode, ...ownMotion })
