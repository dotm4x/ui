import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/timer-reset/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 2h4' }],
  ['path', { d: 'M12 14l3-3' }],
  ['path', { d: 'M4 10a8 8 0 1 1 1 7' }],
  ['path', { d: 'M4 6v4h4' }],
]

/**
 * Resets a timer.
 */
export const TimerReset = createAnimatedIcon({ name: 'TimerReset', iconNode, ...ownMotion })
