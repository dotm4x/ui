import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/banknote-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4' }],
  ['path', { d: 'M15.5 15.5l5.0 5.0' }],
  ['path', { d: 'M20.5 15.5l-5.0 5.0' }],
  ['circle', { cx: 12, cy: 12, r: 2.5 }],
]

/**
 * A payment that failed.
 */
export const BanknoteX = createAnimatedIcon({ name: 'BanknoteX', iconNode, ...ownMotion })
