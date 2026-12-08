import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/thumbs-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 13l-4 8a2 2 0 0 1-3-2l1-4H5a2 2 0 0 1-2-2.5l2-8A2 2 0 0 1 7 3h10z' }],
  ['path', { d: 'M21 13h-4V3h4z' }],
]

/**
 * Rejects.
 */
export const ThumbsDown = createAnimatedIcon({ name: 'ThumbsDown', iconNode, ...ownMotion })
