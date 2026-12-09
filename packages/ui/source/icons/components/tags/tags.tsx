import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tags/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 12V5a1 1 0 0 1 1-1h7l8 8-6 6z' }],
  ['path', { d: 'M6.5 8.5h.01' }],
  ['path', { d: 'M13 4l8 8-6 6' }],
]

/**
 * Several tags.
 */
export const Tags = createAnimatedIcon({ name: 'Tags', iconNode, ...ownMotion })
