import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eye-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 6.3a9 9 0 0 1 2-.3c4 0 7 2 9 6a12 12 0 0 1-2 3' }],
  ['path', { d: 'M15 17.5a9 9 0 0 1-3 .5c-4 0-7-2-9-6a12 12 0 0 1 3.5-4.5' }],
  ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }],
  ['path', { d: 'm4 4 16 16' }],
]

/**
 * Hides visible content.
 */
export const EyeOff = createAnimatedIcon({ name: 'EyeOff', iconNode, ...ownMotion })
