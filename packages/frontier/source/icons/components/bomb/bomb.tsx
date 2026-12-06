import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/bomb/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 11, cy: 14, r: 7 }],
  ['path', { d: 'M16 8l2-2' }],
  ['path', { d: 'M18 3v.01M21 6h.01M15 3h.01' }],
]

/**
 * A bomb.
 */
export const Bomb = createAnimatedIcon({ name: 'Bomb', iconNode, ...ownMotion })
