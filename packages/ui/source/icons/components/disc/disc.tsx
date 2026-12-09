import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/disc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M12 6a6 6 0 0 1 6 6' }],
]

/**
 * A record.
 */
export const Disc = createAnimatedIcon({ name: 'Disc', iconNode, ...ownMotion })
