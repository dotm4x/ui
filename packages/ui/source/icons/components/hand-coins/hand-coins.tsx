import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-coins/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 15, cy: 7, r: 4 }],
  ['path', { d: 'M3 15h4l4-1h3a1.5 1.5 0 0 1 0 3h-3' }],
  ['path', { d: 'M3 20h8l9-4.5a1.5 1.5 0 0 0-2-2l-3 2' }],
]

/**
 * Money in hand.
 */
export const HandCoins = createAnimatedIcon({ name: 'HandCoins', iconNode, ...ownMotion })
