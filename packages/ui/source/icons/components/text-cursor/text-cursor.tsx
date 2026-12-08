import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-cursor/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 4a5 5 0 0 1 5 3 5 5 0 0 1 5-3' }],
  ['path', { d: 'M7 20a5 5 0 0 0 5-3 5 5 0 0 0 5 3' }],
  ['path', { d: 'M12 7v10' }],
]

/**
 * A text cursor.
 */
export const TextCursor = createAnimatedIcon({ name: 'TextCursor', iconNode, ...ownMotion })
