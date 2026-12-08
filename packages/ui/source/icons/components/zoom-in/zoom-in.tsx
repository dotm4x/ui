import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zoom-in/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 11, r: 7 }],
  ['path', { d: 'M16 16l5 5' }],
  ['path', { d: 'M11 8v6' }],
  ['path', { d: 'M8 11h6' }],
]

/**
 * Makes bigger.
 */
export const ZoomIn = createAnimatedIcon({ name: 'ZoomIn', iconNode, ...ownMotion })
