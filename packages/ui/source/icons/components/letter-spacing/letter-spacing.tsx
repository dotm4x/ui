import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-spacing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M21 4v16' }],
  ['path', { d: 'M8 17l4-10 4 10' }],
  ['path', { d: 'M9.5 13h5' }],
]

/**
 * Spaces letters.
 */
export const LetterSpacing = createAnimatedIcon({ name: 'LetterSpacing', iconNode, ...ownMotion })
