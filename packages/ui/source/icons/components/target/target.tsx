import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/target/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 5 }],
  ['circle', { cx: 12, cy: 12, r: 1 }],
]

/**
 * A target.
 */
export const Target = createAnimatedIcon({ name: 'Target', iconNode, ...ownMotion })
