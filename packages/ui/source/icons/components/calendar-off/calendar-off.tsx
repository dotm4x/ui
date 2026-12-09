import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Events off.
 */
export const CalendarOff = createAnimatedIcon({ name: 'CalendarOff', iconNode, ...ownMotion })
