import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/coins/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 15A6 6 0 1 1 15 9' }],
  ['path', { d: 'M15 12.5v5' }],
  ['circle', { cx: 15, cy: 15, r: 6 }],
]

/**
 * Coins.
 */
export const Coins = createAnimatedIcon({ name: 'Coins', iconNode, ...ownMotion })
