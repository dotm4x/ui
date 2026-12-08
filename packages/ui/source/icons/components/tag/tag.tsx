import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tag/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z' }],
  ['circle', { cx: 7.5, cy: 7.5, r: 1 }],
]

/**
 * A price tag.
 */
export const Tag = createAnimatedIcon({ name: 'Tag', iconNode, ...ownMotion })
