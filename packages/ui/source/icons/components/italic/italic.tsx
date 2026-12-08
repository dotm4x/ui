import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/italic/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M19 5h-8' }],
  ['path', { d: 'M13 19H5' }],
  ['path', { d: 'm15 5-6 14' }],
]

/**
 * Applies italic emphasis to text.
 */
export const Italic = createAnimatedIcon({ name: 'Italic', iconNode, ...ownMotion })
