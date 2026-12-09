import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tag-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-5 5' }],
  ['path', { d: 'M7.5 7.5h.01' }],
  ['path', { d: 'M14 14.5v5.0' }],
  ['path', { d: 'M11.5 17h5.0' }],
]

/**
 * Adds a tag.
 */
export const TagPlus = createAnimatedIcon({ name: 'TagPlus', iconNode, ...ownMotion })
