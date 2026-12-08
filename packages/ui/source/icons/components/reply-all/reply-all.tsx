import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/reply-all/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 17l-5-5 5-5' }],
  ['path', { d: 'M12 17l-5-5 5-5' }],
  ['path', { d: 'M22 18v-2a4 4 0 0 0-4-4H7' }],
]

/**
 * Replies to everyone.
 */
export const ReplyAll = createAnimatedIcon({ name: 'ReplyAll', iconNode, ...ownMotion })
