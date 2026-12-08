import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/currency/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M6 6l3 3M18 6l-3 3M6 18l3-3M18 18l-3-3' }],
]

/**
 * Currency.
 */
export const Currency = createAnimatedIcon({ name: 'Currency', iconNode, ...ownMotion })
