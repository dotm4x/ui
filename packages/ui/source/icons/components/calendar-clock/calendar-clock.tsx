import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5' }],
  ['path', { d: 'M3 10h17' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M17 14.5V17l1.5 1.5' }],
  ['circle', { cx: 17, cy: 17, r: 5 }],
]

/**
 * An event at a time.
 */
export const CalendarClock = createAnimatedIcon({ name: 'CalendarClock', iconNode, ...ownMotion })
