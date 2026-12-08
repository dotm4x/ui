import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/banknote-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M18 15L18 21' }],
  ['path', { d: 'M15.5 18.5l2.5 2.5 2.5 -2.5' }],
  ['circle', { cx: 12, cy: 12, r: 2.5 }],
]

/**
 * Receives cash.
 */
export const BanknoteArrowDown = createAnimatedIcon({
  name: 'BanknoteArrowDown',
  iconNode,
  ...ownMotion,
})
