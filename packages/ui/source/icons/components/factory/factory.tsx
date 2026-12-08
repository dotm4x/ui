import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/factory/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 20V10l6 4v-4l6 4V5h6v15z' }],
  ['path', { d: 'M2 20h20' }],
  ['path', { d: 'M16 9h.01M19 9h.01' }],
]

/**
 * A factory.
 */
export const Factory = createAnimatedIcon({ name: 'Factory', iconNode, ...ownMotion })
