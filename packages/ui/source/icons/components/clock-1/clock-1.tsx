import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L14 8.54' }],
]

/**
 * The time at 1 o'clock.
 */
export const Clock1 = createAnimatedIcon({ name: 'Clock1', iconNode, ...ownMotion })
