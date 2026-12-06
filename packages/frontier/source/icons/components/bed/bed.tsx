import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/bed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v15' }],
  ['path', { d: 'M3 16h18v4' }],
  ['path', { d: 'M3 11h15a3 3 0 0 1 3 3v2' }],
  ['circle', { cx: 7.5, cy: 8, r: 1.5 }],
]

/**
 * A bed.
 */
export const Bed = createAnimatedIcon({ name: 'Bed', iconNode, ...ownMotion })
