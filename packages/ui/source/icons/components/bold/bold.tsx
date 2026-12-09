import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bold/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 5h6a3.5 3.5 0 0 1 0 7H7z' }],
  ['path', { d: 'M7 12h7a3.5 3.5 0 0 1 0 7H7z' }],
]

/**
 * Applies bold emphasis to text.
 */
export const Bold = createAnimatedIcon({ name: 'Bold', iconNode, ...ownMotion })
