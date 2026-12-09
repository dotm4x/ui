import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/alarm-clock-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 13, r: 8 }],
  ['path', { d: 'M2.5 6.5l3.5-3.5' }],
  ['path', { d: 'M21.5 6.5L18 3' }],
  ['path', { d: 'M6.5 19L5 21' }],
  ['path', { d: 'M17.5 19l1.5 2' }],
  ['path', { d: 'M12 10v6' }],
  ['path', { d: 'M9 13h6' }],
]

/**
 * Adds an alarm.
 */
export const AlarmClockPlus = createAnimatedIcon({ name: 'AlarmClockPlus', iconNode, ...ownMotion })
