import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/watch/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 6 }],
  ['path', { d: 'M12 9v3l2 1.5' }],
  ['path', { d: 'M9 7l1-4h4l1 4' }],
  ['path', { d: 'M9 17l1 4h4l1-4' }],
]

/**
 * A watch.
 */
export const Watch = createAnimatedIcon({ name: 'Watch', iconNode, ...ownMotion })
