import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M9.5 13.0l5.0 5.0' }],
  ['path', { d: 'M14.5 13.0l-5.0 5.0' }],
]

/**
 * Cancels an event.
 */
export const CalendarX = createAnimatedIcon({ name: 'CalendarX', iconNode, ...ownMotion })
