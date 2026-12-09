import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/megaphone-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h4l11-5v16L8 15H4z' }],
  ['path', { d: 'M7 15l1 6h3l-1-5.5' }],
  ['path', { d: 'M22 10v4' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Megaphone is off.
 */
export const MegaphoneOff = createAnimatedIcon({ name: 'MegaphoneOff', iconNode, ...ownMotion })
