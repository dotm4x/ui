import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-5/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L14 15.46' }],
]

/**
 * The time at 5 o'clock.
 */
export const Clock5 = createAnimatedIcon({ name: 'Clock5', iconNode, ...ownMotion })
