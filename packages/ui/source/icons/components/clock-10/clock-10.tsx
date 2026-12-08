import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-10/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L8.54 10' }],
]

/**
 * The time at 10 o'clock.
 */
export const Clock10 = createAnimatedIcon({ name: 'Clock10', iconNode, ...ownMotion })
