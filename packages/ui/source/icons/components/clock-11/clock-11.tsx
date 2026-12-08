import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-11/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L10 8.54' }],
]

/**
 * The time at 11 o'clock.
 */
export const Clock11 = createAnimatedIcon({ name: 'Clock11', iconNode, ...ownMotion })
