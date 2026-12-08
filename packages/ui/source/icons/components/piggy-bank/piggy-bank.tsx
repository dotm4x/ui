import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/piggy-bank/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M5 11c0-3 3-5 7-5 1.5 0 3 .3 4 1l3-2v5l2 1v4h-3l-2 2v3h-3v-2h-3v2H7v-3c-1.5-1-2-3-2-6z' },
  ],
  ['path', { d: 'M15 11h.01' }],
  ['path', { d: 'M9 3.5h4' }],
]

/**
 * Savings.
 */
export const PiggyBank = createAnimatedIcon({ name: 'PiggyBank', iconNode, ...ownMotion })
