import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/coins/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 9, r: 6 }],
  ['path', { d: 'M14.5 9.5a6 6 0 1 1-5 5' }],
  ['path', { d: 'M9 7v4' }],
]

/**
 * Coins.
 */
export const Coins = createAnimatedIcon({ name: 'Coins', iconNode, ...ownMotion })
