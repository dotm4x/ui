import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-12/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L12 8' }],
]

/**
 * The time at 12 o'clock.
 */
export const Clock12 = createAnimatedIcon({ name: 'Clock12', iconNode, ...ownMotion })
