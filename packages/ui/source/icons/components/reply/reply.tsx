import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/reply/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 17l-5-5 5-5' }],
  ['path', { d: 'M4 12h9a7 7 0 0 1 7 7v1' }],
]

/**
 * Replies.
 */
export const Reply = createAnimatedIcon({ name: 'Reply', iconNode, ...ownMotion })
