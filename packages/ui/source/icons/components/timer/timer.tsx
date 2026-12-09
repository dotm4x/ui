import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/timer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 14, r: 8 }],
  ['path', { d: 'M10 2h4' }],
  ['path', { d: 'M12 14l3-3' }],
]

/**
 * A timer.
 */
export const Timer = createAnimatedIcon({ name: 'Timer', iconNode, ...ownMotion })
