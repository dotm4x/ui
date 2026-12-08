import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/database-zap/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z' }],
  ['path', { d: 'M4 6v12c0 1.7 3.6 3 8 3' }],
  ['path', { d: 'M4 12c0 1.7 3.6 3 8 3' }],
  ['path', { d: 'M18 12l-3 4.5h4L16 21' }],
]

/**
 * A fast database.
 */
export const DatabaseZap = createAnimatedIcon({ name: 'DatabaseZap', iconNode, ...ownMotion })
