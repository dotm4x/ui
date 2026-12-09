import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tennis-ball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M5.636 5.636C10 9 10 15 5.636 18.364' }],
  ['path', { d: 'M18.364 5.636C14 9 14 15 18.364 18.364' }],
]

/**
 * A tennis ball.
 */
export const TennisBall = createAnimatedIcon({ name: 'TennisBall', iconNode, ...ownMotion })
