import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/underline/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4v7a5 5 0 0 0 10 0V4' }],
  ['path', { d: 'M5 20h14' }],
]

/**
 * Underlines text.
 */
export const Underline = createAnimatedIcon({ name: 'Underline', iconNode, ...ownMotion })
