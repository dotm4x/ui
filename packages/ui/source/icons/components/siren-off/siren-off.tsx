import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/siren-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 18v-6a5 5 0 0 1 10 0v6' }],
  ['path', { d: 'M12 3v2M4 7l1.5 1.5M20 7l-1.5 1.5' }],
  ['path', { d: 'M4 4l16 16' }],
  ['rect', { x: 5, y: 18, width: 14, height: 3, rx: 1 }],
]

/**
 * Siren is off.
 */
export const SirenOff = createAnimatedIcon({ name: 'SirenOff', iconNode, ...ownMotion })
