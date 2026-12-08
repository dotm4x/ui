import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 7v5l3 2' }],
]

/**
 * Represents time of day or duration.
 */
export const Clock = createAnimatedIcon({ name: 'Clock', iconNode, ...ownMotion })
