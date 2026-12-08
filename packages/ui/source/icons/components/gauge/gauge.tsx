import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gauge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4.5 18a9 9 0 1 1 15 0' }],
  ['path', { d: 'M12 13l4-4' }],
  ['path', { d: 'M12 13h.01' }],
]

/**
 * A gauge.
 */
export const Gauge = createAnimatedIcon({ name: 'Gauge', iconNode, ...ownMotion })
