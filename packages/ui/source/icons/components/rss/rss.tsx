import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rss/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 11a9 9 0 0 1 9 9' }],
  ['path', { d: 'M4 4a16 16 0 0 1 16 16' }],
  ['path', { d: 'M5 19h.01' }],
]

/**
 * A feed.
 */
export const Rss = createAnimatedIcon({ name: 'Rss', iconNode, ...ownMotion })
