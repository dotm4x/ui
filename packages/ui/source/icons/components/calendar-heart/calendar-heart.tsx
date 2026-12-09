import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calendar-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 10h18' }],
  ['path', { d: 'M8 3v4' }],
  ['path', { d: 'M16 3v4' }],
  [
    'path',
    {
      d: 'M12 18c-2-1.3-3.5-2.7-3.5-4.2a1.8 1.8 0 0 1 3.5-.5 1.8 1.8 0 0 1 3.5.5c0 1.5-1.5 2.9-3.5 4.2z',
    },
  ],
]

/**
 * A special date.
 */
export const CalendarHeart = createAnimatedIcon({ name: 'CalendarHeart', iconNode, ...ownMotion })
