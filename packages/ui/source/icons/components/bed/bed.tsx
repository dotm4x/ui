import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M3 17h18' }],
  ['path', { d: 'M21 17v3' }],
  ['path', { d: 'M3 12h14a4 4 0 0 1 4 4v1' }],
  ['rect', { x: 5.5, y: 8.5, width: 4.5, height: 3, rx: 1.5 }],
]

/**
 * A bed.
 */
export const Bed = createAnimatedIcon({ name: 'Bed', iconNode, ...ownMotion })
