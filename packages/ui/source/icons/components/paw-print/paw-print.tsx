import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paw-print/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 10, r: 2 }],
  ['circle', { cx: 10, cy: 5.5, r: 2 }],
  ['circle', { cx: 15, cy: 5.5, r: 2 }],
  ['circle', { cx: 19, cy: 10, r: 2 }],
  ['path', { d: 'M12.5 12c3 0 6 5 4.5 7.5s-3.5 0-4.5 0-3 2.5-4.5 0S9.5 12 12.5 12z' }],
]

/**
 * A paw.
 */
export const PawPrint = createAnimatedIcon({ name: 'PawPrint', iconNode, ...ownMotion })
