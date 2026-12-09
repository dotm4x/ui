import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/crosshair/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 8 }],
  ['path', { d: 'M12 2v5M12 17v5' }],
  ['path', { d: 'M2 12h5M17 12h5' }],
]

/**
 * Aims.
 */
export const Crosshair = createAnimatedIcon({ name: 'Crosshair', iconNode, ...ownMotion })
