import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/link-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 14a4 4 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1.5 1.5' }],
  ['path', { d: 'M14 10a4 4 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1.5-1.5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * A broken link.
 */
export const LinkOff = createAnimatedIcon({ name: 'LinkOff', iconNode, ...ownMotion })
