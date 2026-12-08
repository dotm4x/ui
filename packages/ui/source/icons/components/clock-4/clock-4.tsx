import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-4/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L15.46 14' }],
]

/**
 * The time at 4 o'clock.
 */
export const Clock4 = createAnimatedIcon({ name: 'Clock4', iconNode, ...ownMotion })
