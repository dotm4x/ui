import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flashlight/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 8h10l-2 4v9H9v-9z' }],
  ['path', { d: 'M12 14v2' }],
  ['path', { d: 'M12 2v3' }],
  ['path', { d: 'M6 3l2 2' }],
  ['path', { d: 'M18 3l-2 2' }],
]

/**
 * A torch.
 */
export const Flashlight = createAnimatedIcon({ name: 'Flashlight', iconNode, ...ownMotion })
