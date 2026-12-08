import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/check-circle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'm8.5 12 2.5 2.5 4.5-5' }],
]

/**
 * Confirms that something succeeded or is complete.
 */
export const CheckCircle = createAnimatedIcon({ name: 'CheckCircle', iconNode, ...ownMotion })
