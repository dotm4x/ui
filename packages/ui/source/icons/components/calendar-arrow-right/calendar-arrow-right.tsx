import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-arrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5' }],
  ['path', { d: 'M3 10h17' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  ['path', { d: 'M15 17L21 17' }],
  ['path', { d: 'M18.5 14.5l2.5 2.5 -2.5 2.5' }],
]

/**
 * Moves an event later.
 */
export const CalendarArrowRight = createAnimatedIcon({
  name: 'CalendarArrowRight',
  iconNode,
  ...ownMotion,
})
