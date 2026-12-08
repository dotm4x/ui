import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/send/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 3L3 10.5l7.5 3 3 7.5z' }],
  ['path', { d: 'M10.5 13.5L21 3' }],
]

/**
 * Sends a message.
 */
export const Send = createAnimatedIcon({ name: 'Send', iconNode, ...ownMotion })
