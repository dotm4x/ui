import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/timer-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 2h4' }],
  ['path', { d: 'M12 14l1.5-1.5' }],
  ['path', { d: 'M4.5 8.5a8 8 0 0 0 11 11' }],
  ['path', { d: 'M4 4l16 16' }],
  ['path', { d: 'M19 15a8 8 0 0 0-8-9' }],
]

/**
 * No timer.
 */
export const TimerOff = createAnimatedIcon({ name: 'TimerOff', iconNode, ...ownMotion })
