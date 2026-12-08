import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M8.9 15.5l2.25 2.25 4.5 -4.5' }],
]

/**
 * A confirmed date.
 */
export const CalendarCheck = createAnimatedIcon({ name: 'CalendarCheck', iconNode, ...ownMotion })
