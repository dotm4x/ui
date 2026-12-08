import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/thumbs-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 11l4-8a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2.5l-2 8a2 2 0 0 1-2 1.5H7z' }],
  ['path', { d: 'M3 11h4v10H3z' }],
]

/**
 * Approves.
 */
export const ThumbsUp = createAnimatedIcon({ name: 'ThumbsUp', iconNode, ...ownMotion })
