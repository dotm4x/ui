import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 8v4.5' }],
  ['path', { d: 'M12 15.5h.01' }],
]

/**
 * An alert.
 */
export const CircleAlert = createAnimatedIcon({ name: 'CircleAlert', iconNode, ...ownMotion })
