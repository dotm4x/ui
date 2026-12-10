import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-icon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 4v16' }],
  ['path', { d: 'M18 4v16' }],
  ['path', { d: 'M6 12h12' }],
]

/**
 * A heading.
 */
export const HeadingIcon = createAnimatedIcon({ name: 'HeadingIcon', iconNode, ...ownMotion })
