import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ban/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M5.6 5.6l12.8 12.8' }],
]

/**
 * Not allowed.
 */
export const Ban = createAnimatedIcon({ name: 'Ban', iconNode, ...ownMotion })
