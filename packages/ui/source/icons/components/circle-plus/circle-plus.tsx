import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 8v8' }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Adds.
 */
export const CirclePlus = createAnimatedIcon({ name: 'CirclePlus', iconNode, ...ownMotion })
