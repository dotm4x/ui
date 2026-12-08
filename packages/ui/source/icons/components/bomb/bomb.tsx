import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bomb/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10.5, cy: 14.5, r: 7.5 }],
  ['path', { d: 'M15.8 9.2l1.7-1.7' }],
  ['path', { d: 'M17.5 7.5c1.5-1.5 3-1.5 4 0' }],
  ['path', { d: 'M20 2.5v1.5M23 5.5h-1.5M17.5 3.5l1 1' }],
]

/**
 * A bomb.
 */
export const Bomb = createAnimatedIcon({ name: 'Bomb', iconNode, ...ownMotion })
