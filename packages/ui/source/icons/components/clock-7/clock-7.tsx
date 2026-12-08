import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-7/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L10 15.46' }],
]

/**
 * The time at 7 o'clock.
 */
export const Clock7 = createAnimatedIcon({ name: 'Clock7', iconNode, ...ownMotion })
