import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M12 12.5v6' }],
  ['path', { d: 'M9 15.5h6' }],
]

/**
 * Adds an event.
 */
export const CalendarPlus = createAnimatedIcon({ name: 'CalendarPlus', iconNode, ...ownMotion })
