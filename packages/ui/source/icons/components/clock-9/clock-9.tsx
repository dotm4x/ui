import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-9/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12V6' }],
  ['path', { d: 'M12 12L8 12' }],
]

/**
 * The time at 9 o'clock.
 */
export const Clock9 = createAnimatedIcon({ name: 'Clock9', iconNode, ...ownMotion })
