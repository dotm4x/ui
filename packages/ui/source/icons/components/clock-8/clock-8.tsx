import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-8/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L8.54 14' }],
]

/**
 * The time at 8 o'clock.
 */
export const Clock8 = createAnimatedIcon({ name: 'Clock8', iconNode, ...ownMotion })
