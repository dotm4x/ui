import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20.8 10A9 9 0 1 0 14 20.8' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M19 15v3.5' }],
  ['path', { d: 'M19 21.5h.01' }],
]

/**
 * A time that needs attention.
 */
export const ClockAlert = createAnimatedIcon({ name: 'ClockAlert', iconNode, ...ownMotion })
