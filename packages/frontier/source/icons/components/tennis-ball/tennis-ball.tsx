import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/tennis-ball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M5.6 5.6c4 3 4 9 0 12.8' }],
  ['path', { d: 'M18.4 5.6c-4 3-4 9 0 12.8' }],
]

/**
 * A tennis ball.
 */
export const TennisBall = createAnimatedIcon({ name: 'TennisBall', iconNode, ...ownMotion })
