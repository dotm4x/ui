import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/banknote-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M14.8 18l2.0 2.0 4.0 -4.0' }],
  ['circle', { cx: 12, cy: 12, r: 2.5 }],
]

/**
 * A payment that arrived.
 */
export const BanknoteCheck = createAnimatedIcon({ name: 'BanknoteCheck', iconNode, ...ownMotion })
