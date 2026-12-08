import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layers/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm12 3 9 4.5-9 4.5-9-4.5z' }],
  ['path', { d: 'm3 12 9 4.5 9-4.5' }],
  ['path', { d: 'm3 16.5 9 4.5 9-4.5' }],
]

/**
 * Represents content stacked above other content.
 */
export const Layers = createAnimatedIcon({ name: 'Layers', iconNode, ...ownMotion })
