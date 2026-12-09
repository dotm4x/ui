import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/zap-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 2L4 14h7l-1 8 9-12h-7z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Power off.
 */
export const ZapOff = createAnimatedIcon({ name: 'ZapOff', iconNode, ...ownMotion })
