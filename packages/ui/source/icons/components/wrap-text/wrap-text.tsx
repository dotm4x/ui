import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wrap-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h15a3 3 0 0 1 0 6h-4' }],
  ['path', { d: 'M3 18h7' }],
  ['path', { d: 'M16 16l-2 2 2 2' }],
]

/**
 * Wraps a line.
 */
export const WrapText = createAnimatedIcon({ name: 'WrapText', iconNode, ...ownMotion })
