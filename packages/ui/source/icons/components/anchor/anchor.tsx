import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/anchor/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 5, r: 2 }],
  ['path', { d: 'M12 7v14' }],
  ['path', { d: 'M5 13a7 8 0 0 0 14 0' }],
  ['path', { d: 'M8 10h8' }],
]

/**
 * An anchor.
 */
export const Anchor = createAnimatedIcon({ name: 'Anchor', iconNode, ...ownMotion })
