import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-ellipsis/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 12h.01' }],
  ['path', { d: 'M12 12h.01' }],
  ['path', { d: 'M16 12h.01' }],
]

/**
 * Shows that more options are available.
 */
export const CircleEllipsis = createAnimatedIcon({ name: 'CircleEllipsis', iconNode, ...ownMotion })
