import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/podcast/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 10, r: 2 }],
  ['path', { d: 'M10.5 21l.5-6h2l.5 6z' }],
  ['path', { d: 'M7 15a7 7 0 1 1 10 0' }],
]

/**
 * A broadcast.
 */
export const Podcast = createAnimatedIcon({ name: 'Podcast', iconNode, ...ownMotion })
